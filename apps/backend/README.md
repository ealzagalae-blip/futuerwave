# ASP.NET Core Backend

Project created as an ASP.NET Core Web API. Key endpoint scaffolded:

- `GET /api/integration/m365/status` — returns mock MS365 status JSON.

Place Sale Buzz integration code in `Controllers/IntegrationController.cs` or
extract to a service class. Add DB context and migration steps when connecting
to a SQL Server or other RDBMS.
