# Multi-stage Dockerfile for Academic Project Manager
# Builds Angular 21 frontend and Spring Boot 4 backend into a single unified container

# Stage 1: Build Angular Frontend
FROM node:22-alpine AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build -- --configuration production

# Stage 2: Build Spring Boot Backend with embedded Frontend static assets
FROM eclipse-temurin:21-jdk-alpine AS backend-builder
WORKDIR /app/backend
COPY backend/.mvn .mvn
COPY backend/mvnw backend/pom.xml ./
RUN chmod +x ./mvnw && ./mvnw dependency:go-offline -B || true

# Copy backend source
COPY backend/src ./src

# Embed compiled Angular SPA into Spring Boot's static resources directory
COPY --from=frontend-builder /app/frontend/dist/frontend/browser/ ./src/main/resources/static/

# Build Spring Boot executable JAR
RUN ./mvnw clean package -DskipTests -B

# Stage 3: Minimal Production Runtime
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

# Run as non-privileged user for security
RUN addgroup -S academic && adduser -S academic -G academic
USER academic:academic

COPY --from=backend-builder /app/backend/target/*.jar app.jar

ENV PORT=8080
EXPOSE 8080

CMD ["sh", "-c", "exec java -Dserver.port=${PORT:-8080} -Djava.security.egd=file:/dev/./urandom -jar app.jar"]
