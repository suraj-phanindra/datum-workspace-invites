# Spec — workspace invites

## db.users

The users table has columns id, users.contact_email, and name.
The API route GET /users/:id selects users.contact_email when rendering a user.
The frontend UserCard reads user.contact_email at line 18 and displays it.

## Contract

- db.users: { id, contact_email, name } (v7)
- api.GET /users/:id: returns { id, contact_email, name }

<!-- datum: users column email -> contact_email (migration 0042, asha) -->
