package com.example.grievanceportal.service;

import com.example.grievanceportal.entity.Complaint;
import com.example.grievanceportal.repository.ComplaintRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Date;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class ComplaintService {

    @Autowired
    private ComplaintRepository complaintRepository;

    public Complaint submitComplaint(Complaint complaint) {
        complaint.setCreatedAt(new Date());
        
        // Initialize timeline
        Complaint.TimelineEntry entry = new Complaint.TimelineEntry();
        entry.setStatus("Complaint Submitted");
        entry.setDate(new Date());
        entry.setComment("Complaint has been submitted successfully");
        
        List<Complaint.TimelineEntry> timeline = new ArrayList<>();
        timeline.add(entry);
        complaint.setTimeline(timeline);
        
        return complaintRepository.save(complaint);
    }

    public List<Complaint> getComplaintsByCsrid(String csrid) {
        return complaintRepository.findBycsrid(csrid);
    }

    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAll();
    }

    public Page<Complaint> getAllComplaintsPaginated(Pageable pageable) {
        return complaintRepository.findAll(pageable);
    }

    public List<Complaint> getComplaintsByStatus(String status) {
        return complaintRepository.findByStatus(status);
    }

    public Complaint updateComplaintStatus(Long id, String status, String comment) {
        Optional<Complaint> complaintOpt = complaintRepository.findById(id);
        if (complaintOpt.isPresent()) {
            Complaint complaint = complaintOpt.get();
            complaint.setStatus(status);
            complaint.setUpdatedAt(new Date());

            // Add timeline entry
            Complaint.TimelineEntry entry = new Complaint.TimelineEntry();
            entry.setStatus(status);
            entry.setDate(new Date());
            entry.setComment(comment);

            List<Complaint.TimelineEntry> timeline = complaint.getTimeline();
            if (timeline == null) {
                timeline = new ArrayList<>();
            }
            timeline.add(entry);
            complaint.setTimeline(timeline);

            return complaintRepository.save(complaint);
        }
        return null;
    }

    public Complaint assignComplaint(Long id, String csrid, String department) {
        Optional<Complaint> complaintOpt = complaintRepository.findById(id);
        if (complaintOpt.isPresent()) {
            Complaint complaint = complaintOpt.get();
            complaint.setCsrid(csrid);
            complaint.setDepartment(department);
            complaint.setUpdatedAt(new Date());

            // Add timeline entry
            Complaint.TimelineEntry entry = new Complaint.TimelineEntry();
            entry.setStatus("Assigned");
            entry.setDate(new Date());
            entry.setComment("Complaint assigned to " + department + " department");

            List<Complaint.TimelineEntry> timeline = complaint.getTimeline();
            if (timeline == null) {
                timeline = new ArrayList<>();
            }
            timeline.add(entry);
            complaint.setTimeline(timeline);

            return complaintRepository.save(complaint);
        }
        return null;
    }

    public Complaint addResponse(Long id, String response) {
        Optional<Complaint> complaintOpt = complaintRepository.findById(id);
        if (complaintOpt.isPresent()) {
            Complaint complaint = complaintOpt.get();
            complaint.setResponse(response);
            complaint.setUpdatedAt(new Date());

            // Add timeline entry
            Complaint.TimelineEntry entry = new Complaint.TimelineEntry();
            entry.setStatus("Response Added");
            entry.setDate(new Date());
            entry.setComment("Official response added to the complaint");

            List<Complaint.TimelineEntry> timeline = complaint.getTimeline();
            if (timeline == null) {
                timeline = new ArrayList<>();
            }
            timeline.add(entry);
            complaint.setTimeline(timeline);

            return complaintRepository.save(complaint);
        }
        return null;
    }
}