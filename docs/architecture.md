# Architecture notes

The first release uses a modular monolith: one Express API, one MongoDB database, and a React web client.

Core domain sequence:
1. User publishes an opt-in TravelIntention.
2. Discovery finds compatible intentions and opted-in online users.
3. Users create Connections.
4. Connected users form a Group.
5. Group members discuss timing, route and vehicle.
6. An authorized member initiates a GroupBooking.
7. Members agree individual FareContributions.

Privacy principles:
- Online presence is opt-in and should expire after missed heartbeats.
- Never expose exact live coordinates in public discovery.
- Store only location data needed for matching and disclose it only to authorized participants.
- Add authentication and resource-level authorization before exposing any personal data.
