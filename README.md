# RideTogether MVP

Connect first. Travel together.

## Requirements
- Node.js 20 or newer
- npm 10 or newer
- MongoDB local instance or MongoDB Atlas connection string

## Setup

1. Install dependencies from the repository root:

   ```bash
   npm install
   ```

2. Configure the backend:

   ```bash
   cp server/.env.example server/.env
   ```

   Set `MONGODB_URI` to your local MongoDB URI or Atlas connection string.

3. Configure the frontend:

   ```bash
   cp client/.env.example client/.env
   ```

4. Start both applications from the root:

   ```bash
   npm run dev
   ```

5. Open http://localhost:5173. Backend runs on http://localhost:4000.

## Health checks
- API: `GET http://localhost:4000/api/v1/health`
- Database: `GET http://localhost:4000/api/v1/health/database`

## Current implementation
- React + TypeScript starter page
- Express + TypeScript API
- MongoDB connection and health check
- Initial User and TravelIntention Mongoose models
- GeoJSON point validation and 2dsphere index

Authentication, discovery, connections, groups and booking workflows are not implemented yet; they are subsequent milestones.

## Important
This is a development scaffold, not a production-ready ride marketplace. Before real-world rides, implement authentication, authorization, user/vehicle verification, privacy controls, safety reporting, booking confirmation, and review applicable transport and insurance requirements.
