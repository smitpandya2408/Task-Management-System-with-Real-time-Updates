import 'dotenv/config.js';

console.log('Testing imports...');

try {
    console.log('1. Testing express...');
    import('express').then(() => console.log('✓ Express loaded'));
} catch (e) {
    console.error('Express error:', e.message);
}

try {
    console.log('2. Testing cors...');
    import('cors').then(() => console.log('✓ CORS loaded'));
} catch (e) {
    console.error('CORS error:', e.message);
}

try {
    console.log('3. Testing mongoose...');
    import('mongoose').then(() => console.log('✓ Mongoose loaded'));
} catch (e) {
    console.error('Mongoose error:', e.message);
}

try {
    console.log('4. Testing config/db...');
    import('./config/db.js').then(() => console.log('✓ DB config loaded'));
} catch (e) {
    console.error('DB config error:', e.message);
}

try {
    console.log('5. Testing routes/auth...');
    import('./routes/auth.js').then(() => console.log('✓ Auth routes loaded'));
} catch (e) {
    console.error('Auth routes error:', e.message);
}

try {
    console.log('6. Testing routes/tasks...');
    import('./routes/tasks.js').then(() => console.log('✓ Tasks routes loaded'));
} catch (e) {
    console.error('Tasks routes error:', e.message);
}

console.log('All imports checked');
