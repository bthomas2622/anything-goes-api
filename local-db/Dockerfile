FROM postgres:17-alpine

# Copy initialization scripts
COPY init/ /docker-entrypoint-initdb.d/

# Set environment variables
ENV POSTGRES_USER=postgres
ENV POSTGRES_PASSWORD=postgres
ENV POSTGRES_DB=dev_db

# Expose the PostgreSQL port
EXPOSE 5432

# Add a health check
HEALTHCHECK --interval=5s --timeout=5s --retries=3 CMD pg_isready -U postgres || exit 1