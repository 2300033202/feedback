package com.example.grievanceportal.service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.Map;

@Service
public class JwtService {

    private final SecretKey key;
    private final long expiration;

    public JwtService(
            @Value("${jwt.secret:S29iN5KeixyPeEN661YYWCjqqOfd7B+ANe/1U89bjo8=}") String secret,
            @Value("${jwt.expiration-ms:86400000}") long expiration_ms
    ) {
        SecretKey temp;
        try {
            byte[] decoded = Decoders.BASE64.decode(secret);
            temp = decoded.length >= 16 ? Keys.hmacShaKeyFor(decoded)
                    : Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        } catch (Exception e) {
            temp = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        }

        this.key = temp;
        this.expiration = expiration_ms;
    }

    public String generateToken(String email, String role) {
        long now = System.currentTimeMillis();
        return Jwts.builder()
                .setClaims(Map.of("email", email, "role", role))
                .setIssuedAt(new Date(now))
                .setExpiration(new Date(now + expiration))
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
    }

    public Claims parseClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(token)
                .getBody();
    }
}
