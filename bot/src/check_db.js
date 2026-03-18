import mysql from 'mysql2/promise';

async function check() {
    const connection = await mysql.createConnection({
        host: 'db',
        user: 'Furntr_user',
        password: 'Furntr_Secur3!DB',
        database: 'Furntr'
    });
    const [rows] = await connection.execute('SELECT id, title, ai_model, author FROM news ORDER BY id DESC LIMIT 10');
    console.log(JSON.stringify(rows, null, 2));
    process.exit(0);
}

check().catch(err => {
    console.error(err);
    process.exit(1);
});
