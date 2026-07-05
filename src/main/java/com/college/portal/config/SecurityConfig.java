package com.college.portal.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class SecurityConfig {

    @Autowired
    private JwtFilter jwtFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            .cors()
            .and()
            .csrf().disable()

            .authorizeRequests()

            .antMatchers(
                "/uploads/**",
                "/auth/**"
            ).permitAll()

            .antMatchers(
                "/lost-items/**",
                "/found-items/**",
                "/exchange/**"
            ).authenticated()

            .antMatchers("/admin/**")
            .hasRole("ADMIN")

            .anyRequest()
            .authenticated()

            .and()
            .httpBasic().disable()
            .formLogin().disable()

            .addFilterBefore(
                jwtFilter,
                UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}