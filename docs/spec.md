# Spec — workspace invites

## db.users

The users table has columns id, users.email, and name.
The API route GET /users/:id selects users.email when rendering a user.
The frontend UserCard reads user.email at line 18 and displays it.

## Contract

- db.users: { id, email, name } (v7)
- api.GET /users/:id: returns { id, email, name }
