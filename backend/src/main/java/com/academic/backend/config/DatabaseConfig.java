package com.academic.backend.config;

import com.zaxxer.hikari.HikariDataSource;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;

import javax.sql.DataSource;
import java.net.URI;

@Configuration
@Slf4j
public class DatabaseConfig {

    @Value("${spring.datasource.url:jdbc:postgresql://localhost:5432/academic_db}")
    private String defaultJdbcUrl;

    @Value("${spring.datasource.username:postgres}")
    private String defaultUsername;

    @Value("${spring.datasource.password:postgres}")
    private String defaultPassword;

    @Value("${DATABASE_URL:}")
    private String envDatabaseUrl;

    @Bean
    @Primary
    public DataSource dataSource() {
        HikariDataSource dataSource = new HikariDataSource();
        dataSource.setDriverClassName("org.postgresql.Driver");

        // If DATABASE_URL is set (Render / Heroku / Railway standard)
        if (envDatabaseUrl != null && !envDatabaseUrl.isBlank()) {
            log.info("Detected DATABASE_URL environment variable. Configuring DataSource...");
            try {
                if (envDatabaseUrl.startsWith("jdbc:")) {
                    dataSource.setJdbcUrl(envDatabaseUrl);
                    dataSource.setUsername(defaultUsername);
                    dataSource.setPassword(defaultPassword);
                    return dataSource;
                }

                // Convert postgres:// or postgresql:// to standard JDBC URL
                String httpFormatted = envDatabaseUrl
                        .replaceFirst("^postgres://", "http://")
                        .replaceFirst("^postgresql://", "http://");

                URI uri = new URI(httpFormatted);
                String host = uri.getHost();
                int port = uri.getPort() == -1 ? 5432 : uri.getPort();
                String path = uri.getPath();
                String dbName = (path != null && path.length() > 1) ? path.substring(1) : "academic_db";

                String jdbcUrl = "jdbc:postgresql://" + host + ":" + port + "/" + dbName;
                dataSource.setJdbcUrl(jdbcUrl);

                String userInfo = uri.getUserInfo();
                if (userInfo != null && userInfo.contains(":")) {
                    String[] credentials = userInfo.split(":", 2);
                    dataSource.setUsername(credentials[0]);
                    dataSource.setPassword(credentials[1]);
                } else if (userInfo != null) {
                    dataSource.setUsername(userInfo);
                    dataSource.setPassword(defaultPassword);
                } else {
                    dataSource.setUsername(defaultUsername);
                    dataSource.setPassword(defaultPassword);
                }

                log.info("Successfully configured DataSource connecting to {}:{}", host, port);
                return dataSource;
            } catch (Exception e) {
                log.warn("Failed to parse DATABASE_URL ({}), falling back to default properties", e.getMessage());
            }
        }

        // Standard Spring datasource fallback
        dataSource.setJdbcUrl(defaultJdbcUrl);
        dataSource.setUsername(defaultUsername);
        dataSource.setPassword(defaultPassword);
        return dataSource;
    }
}
