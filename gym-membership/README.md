# Gym Membership API (LG5, Brief 15)

Backend Development Fundamentals group project: a REST API built with Node.js, Express, MongoDB (Mongoose), bcryptjs and JWT.

## Rules from the brief
- **Access rule:** a trainer sees only assigned members (`middleware/accessRule.js`)
- **Data rule:** an expired plan cannot check in (`controllers/checkinController.js`)
- **Limit rule:** one active plan at a time (`assignPlan` in `controllers/memberController.js`)

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and fill in `MONGODB_URI` and `JWT_SECRET`.
3. `npm run seed` creates the admin account from the `ADMIN_*` values.
4. `npm start` runs the server on port 5000.

## Endpoints
| Method | Path | Who | Purpose |
| --- | --- | --- | --- |
| POST | /api/auth/register | public | Register a trainer |
| POST | /api/auth/login | public | Get a JWT |
| GET/POST | /api/plans | token (POST: admin) | List or create plans |
| GET/PUT/DELETE | /api/plans/:id | token (PUT, DELETE: admin) | Read, update, delete a plan |
| POST | /api/members | token | Create a member |
| GET | /api/members | token | List members (trainer: own only) |
| GET/PUT | /api/members/:id | token | Read or update a member |
| DELETE | /api/members/:id | admin | Delete a member |
| POST | /api/members/:id/plan | token | Assign a plan (Limit rule) |
| POST | /api/members/:id/checkin | token | Check in (Data rule) |

Send the token as `Authorization: Bearer <token>`.

## Testing
Import `postman/GymMembership.postman_collection.json` into Postman and run the requests in order.

## Team
Role 1 Vikranth, Role 2 Yashwanth, Role 3 Varun, Role 4 Varshith, Role 5 Charan, Role 6 B. Navdeep.
