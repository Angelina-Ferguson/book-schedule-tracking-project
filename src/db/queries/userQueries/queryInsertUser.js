//inserts a user into the users db
export function queryInsertUser (userData) {
    try {
        const db = drizzle(connection);
        db.insert(users).values(req);
        return;
    } catch (e){
        return e;
    }
}