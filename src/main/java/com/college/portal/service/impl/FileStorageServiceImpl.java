package com.college.portal.service.impl;

import com.college.portal.service.FileStorageService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class FileStorageServiceImpl implements FileStorageService {

    @Value("${file.upload-dir}")
    private String uploadDir;

@Override
public String saveFile(MultipartFile file) {

    try {
        String original = file.getOriginalFilename();

        if (original == null) {
            throw new RuntimeException("Invalid file");
        }

        String fileName = UUID.randomUUID() + "_" + original;

        Path uploadPath = Paths.get(uploadDir).toAbsolutePath().normalize();

        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath); // ✅ create folder
        }

        Path filePath = uploadPath.resolve(fileName);

        System.out.println("Saving to: " + filePath.toString());

        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        return "/uploads/" + fileName;

    } catch (Exception e) {
        e.printStackTrace();
        throw new RuntimeException("File upload failed: " + e.getMessage());
    }
}
}
