package com.academic.backend.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.Resource;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import org.springframework.web.servlet.resource.PathResourceResolver;

import java.io.IOException;

/**
 * Configures Spring Web MVC to serve Angular Single Page Application (SPA).
 * Static assets (.js, .css, images) are served directly.
 * Angular client-side routes (e.g. /projects, /login) are routed to index.html.
 * Backend /api routes pass through to Spring @RestControllers.
 */
@Configuration
public class WebSpaConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry.addResourceHandler("/**")
                .addResourceLocations("classpath:/static/")
                .resourceChain(true)
                .addResolver(new PathResourceResolver() {
                    @Override
                    protected Resource getResource(String resourcePath, Resource location) throws IOException {
                        // Pass API calls through to REST controllers
                        if (resourcePath.startsWith("api") || resourcePath.startsWith("/api")) {
                            return null;
                        }
                        Resource requestedResource = location.createRelative(resourcePath);
                        // If file exists return it; otherwise forward to index.html for Angular router
                        return requestedResource.exists() && requestedResource.isReadable()
                                ? requestedResource
                                : location.createRelative("index.html");
                    }
                });
    }
}
