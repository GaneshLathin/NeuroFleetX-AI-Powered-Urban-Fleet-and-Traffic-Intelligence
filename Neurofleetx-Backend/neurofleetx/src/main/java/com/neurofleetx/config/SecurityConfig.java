package com.neurofleetx.config;

import com.neurofleetx.util.JwtAuthenticationFilter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Autowired
    private JwtAuthenticationFilter jwtAuthenticationFilter;

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .csrf(csrf -> csrf.disable())
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))

                .authorizeHttpRequests(auth -> auth

                        /* ---------------- PUBLIC ---------------- */
// Allow only login publicly
                                .requestMatchers(HttpMethod.POST, "/api/auth/login").permitAll()

// Register is ADMIN ONLY
                                .requestMatchers(HttpMethod.POST, "/api/auth/register").hasAuthority("ADMIN")

                        /* ---------------- TRIP CONTROLLER ---------------- */
                        .requestMatchers(HttpMethod.GET, "/api/trips/**")
                        .hasAnyAuthority("ADMIN", "MANAGER", "DRIVER")

                        .requestMatchers(HttpMethod.POST, "/api/trips")
                        .hasAnyAuthority("ADMIN", "MANAGER")

                        // MODIFIED: Full PUT update and specific status PUT update

                        .requestMatchers(HttpMethod.PUT, "/api/trips/**")
                        .hasAnyAuthority("ADMIN", "MANAGER")
                                .requestMatchers( "/api/gps/**")
                                .hasAnyAuthority("ADMIN", "MANAGER","DRIVER")

                                // MODIFIED: Full DELETE now supported
                        .requestMatchers(HttpMethod.DELETE, "/api/trips/**")
                        .hasAuthority("ADMIN")

                        /* ---------------- VEHICLES ---------------- */
                        .requestMatchers(HttpMethod.GET, "/api/vehicles/**")
                        .hasAnyAuthority("ADMIN", "MANAGER", "DRIVER")

                        .requestMatchers(HttpMethod.POST, "/api/vehicles")
                        .hasAnyAuthority("ADMIN", "MANAGER")

                        .requestMatchers(HttpMethod.PUT, "/api/vehicles/**")
                        .hasAnyAuthority("ADMIN", "MANAGER")

                        .requestMatchers(HttpMethod.DELETE, "/api/vehicles/**")
                        .hasAuthority("ADMIN")

                        /* ---------------- DRIVERS ---------------- */
                                .requestMatchers( "/api/drivers/**")
                                .hasAuthority("ADMIN")

                                .requestMatchers(HttpMethod.GET, "/api/drivers/{id}")
                        .hasAnyAuthority("DRIVER", "ADMIN", "MANAGER")

                        .requestMatchers(HttpMethod.GET, "/api/drivers/**")
                        .hasAnyAuthority("ADMIN", "MANAGER")



                        /* ---------------- AI ---------------- */
                        .requestMatchers(HttpMethod.GET, "/api/ai/**")
                        .hasAnyAuthority("ADMIN", "MANAGER", "DRIVER")

                        .requestMatchers(HttpMethod.POST, "/api/ai/**")
                        .hasAnyAuthority("ADMIN", "MANAGER")

                        /* ---------------- ALERTS ---------------- */
                        .requestMatchers(HttpMethod.GET, "/api/alerts/unresolved")
                        .hasAnyAuthority("ADMIN", "MANAGER", "DRIVER")

                        .requestMatchers(HttpMethod.GET, "/api/alerts/**")
                        .hasAnyAuthority("ADMIN", "MANAGER" , "DRIVER")

                        .requestMatchers(HttpMethod.POST, "/api/alerts")
                        .hasAuthority("ADMIN")

                        .requestMatchers(HttpMethod.PUT, "/api/alerts/**")
                        .hasAuthority("ADMIN")

                        .requestMatchers(HttpMethod.DELETE, "/api/alerts/**")
                        .hasAuthority("ADMIN")
                                .requestMatchers("/api/traffic/**")
                                .hasAuthority("MANAGER")

                        /* ---------------- OTHER ---------------- */
                        .anyRequest().authenticated()
                )

                .sessionManagement(session ->
                        session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                )

                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }


    @Bean
    public UrlBasedCorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(Arrays.asList(
                "http://localhost:5173"
        ));
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(Arrays.asList("Authorization", "Content-Type", "Accept"));
        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);

        return source;
    }
}