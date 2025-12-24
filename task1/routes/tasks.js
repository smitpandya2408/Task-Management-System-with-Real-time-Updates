import express from 'express';
import Task from '../models/Task.js';
import ErrorResponse from '../utils/errorResponse.js';
import asyncHandler from 'express-async-handler';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/tasks
// @desc    Get all tasks for a user
// @access  Private
router.get('/', protect, asyncHandler(async (req, res, next) => {
    const { status, priority, search } = req.query;

    let query = { user: req.user.id };

    if (status && status !== 'all') {
        query.status = status;
    }

    if (priority && priority !== 'all') {
        query.priority = priority;
    }

    if (search) {
        query.$or = [
            { title: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } }
        ];
    }

    const tasks = await Task.find(query).sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        count: tasks.length,
        tasks
    });
}));

// @route   GET /api/tasks/stats
// @desc    Get task statistics
// @access  Private
router.get('/stats', protect, asyncHandler(async (req, res, next) => {
    const total = await Task.countDocuments({ user: req.user.id });
    const completed = await Task.countDocuments({ user: req.user.id, status: 'completed' });
    const inProgress = await Task.countDocuments({ user: req.user.id, status: 'in-progress' });
    const pending = await Task.countDocuments({ user: req.user.id, status: 'pending' });

    res.status(200).json({
        success: true,
        stats: {
            total,
            completed,
            inProgress,
            pending,
            completionRate: total > 0 ? Math.round((completed / total) * 100) : 0
        }
    });
}));

// @route   GET /api/tasks/:id
// @desc    Get single task
// @access  Private
router.get('/:id', protect, asyncHandler(async (req, res, next) => {
    const task = await Task.findById(req.params.id);

    if (!task) {
        return next(new ErrorResponse('Task not found', 404));
    }

    // Make sure user is task owner
    if (task.user.toString() !== req.user.id) {
        return next(new ErrorResponse('Not authorized to access this task', 403));
    }

    res.status(200).json({
        success: true,
        task
    });
}));

// @route   POST /api/tasks
// @desc    Create new task
// @access  Private
router.post('/', protect, asyncHandler(async (req, res, next) => {
    const { title, description, priority, status, dueDate, tags } = req.body;

    if (!title) {
        return next(new ErrorResponse('Please provide task title', 400));
    }

    const task = await Task.create({
        title,
        description,
        priority: priority || 'medium',
        status: status || 'pending',
        dueDate,
        tags: tags || [],
        user: req.user.id
    });

    res.status(201).json({
        success: true,
        task
    });
}));

// @route   PUT /api/tasks/:id
// @desc    Update task
// @access  Private
router.put('/:id', protect, asyncHandler(async (req, res, next) => {
    let task = await Task.findById(req.params.id);

    if (!task) {
        return next(new ErrorResponse('Task not found', 404));
    }

    // Make sure user is task owner
    if (task.user.toString() !== req.user.id) {
        return next(new ErrorResponse('Not authorized to update this task', 403));
    }

    task = await Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new: true,
            runValidators: true
        }
    );

    res.status(200).json({
        success: true,
        task
    });
}));

// @route   DELETE /api/tasks/:id
// @desc    Delete task
// @access  Private
router.delete('/:id', protect, asyncHandler(async (req, res, next) => {
    const task = await Task.findById(req.params.id);

    if (!task) {
        return next(new ErrorResponse('Task not found', 404));
    }

    // Make sure user is task owner
    if (task.user.toString() !== req.user.id) {
        return next(new ErrorResponse('Not authorized to delete this task', 403));
    }

    await Task.findByIdAndDelete(req.params.id);

    res.status(200).json({
        success: true,
        message: 'Task deleted successfully'
    });
}));

export default router;
