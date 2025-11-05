package com.example.grievanceportal.controller;

import com.example.grievanceportal.dto.ComplaintRequest;
import com.example.grievanceportal.dto.StatusUpdateRequest;
import com.example.grievanceportal.entity.Complaint;
import com.example.grievanceportal.entity.User;
import com.example.grievanceportal.service.AuthService;
import com.example.grievanceportal.service.ComplaintService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.Date;
import java.util.List;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    @Autowired
    private ComplaintService complaintService;

    @Autowired
    private AuthService authService;

    // ✅ FIXED SUBMIT COMPLAINT
    @PostMapping("/submit")
    public ResponseEntity<?> submitComplaint(
            @Valid @RequestBody ComplaintRequest request,
            @RequestHeader(value = "Authorization", required = false) String authHeader
    ) {

        // ✅ Check token exists
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.status(401).body("401::Missing token");
        }

        // ✅ Extract token
        String token = authHeader.substring(7);

        // ✅ Validate token
        User user = authService.getProfileByToken(token);
        if (user == null) {
            return ResponseEntity.status(403).body("403::Invalid token");
        }

        // ✅ Creating complaint
        Complaint complaint = new Complaint();
        complaint.setSubject(request.subject());
        complaint.setDescription(request.description());
        complaint.setCategory(request.category());
        complaint.setPriority(request.priority());
        complaint.setAttachmentUrl(request.attachmentUrl());

        // ✅ Username automatically assigned
        complaint.setUsername(user.getEmail());

        complaint.setStatus("New");
        complaint.setCreatedAt(new Date());
        complaint.setUpdatedAt(new Date());

        Complaint saved = complaintService.submitComplaint(complaint);

        return ResponseEntity.ok(saved);
    }

    // ✅ GET by CSRID
    @GetMapping("/user/{csrid}")
    public ResponseEntity<List<Complaint>> getComplaintsByCsrid(@PathVariable String csrid) {
        return ResponseEntity.ok(complaintService.getComplaintsByCsrid(csrid));
    }

    // ✅ GET all
    @GetMapping("/all")
    public ResponseEntity<List<Complaint>> getAllComplaints() {
        return ResponseEntity.ok(complaintService.getAllComplaints());
    }

    // ✅ GET by status
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Complaint>> getComplaintsByStatus(@PathVariable String status) {
        return ResponseEntity.ok(complaintService.getComplaintsByStatus(status));
    }

    // ✅ PAGINATED GET
    @GetMapping("/paginated")
    public ResponseEntity<Page<Complaint>> getAllComplaintsPaginated(Pageable pageable) {
        return ResponseEntity.ok(complaintService.getAllComplaintsPaginated(pageable));
    }

    // ✅ UPDATE STATUS
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(
            @PathVariable Long id,
            @RequestBody StatusUpdateRequest request
    ) {
        Complaint updatedComplaint = complaintService.updateComplaintStatus(id, request.status(), request.comment());
        return updatedComplaint != null
                ? ResponseEntity.ok(updatedComplaint)
                : ResponseEntity.notFound().build();
    }

    // ✅ ASSIGN CSR + DEPARTMENT
    @PutMapping("/{id}/assign")
    public ResponseEntity<?> assignComplaint(
            @PathVariable Long id,
            @RequestParam String csrid,
            @RequestParam String department
    ) {
        Complaint updatedComplaint = complaintService.assignComplaint(id, csrid, department);
        return updatedComplaint != null
                ? ResponseEntity.ok(updatedComplaint)
                : ResponseEntity.notFound().build();
    }

    // ✅ ADD RESPONSE
    @PutMapping("/{id}/response")
    public ResponseEntity<?> addResponse(
            @PathVariable Long id,
            @RequestParam String response
    ) {
        Complaint updatedComplaint = complaintService.addResponse(id, response);
        return updatedComplaint != null
                ? ResponseEntity.ok(updatedComplaint)
                : ResponseEntity.notFound().build();
    }
}
