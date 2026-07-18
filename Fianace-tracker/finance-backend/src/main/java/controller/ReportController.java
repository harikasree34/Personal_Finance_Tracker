package controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import entity.Transaction;
import service.TransactionService;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "http://localhost:4201")
public class ReportController {

    @Autowired
    private TransactionService transactionService;

    @GetMapping
    public List<Transaction> getReport() {
        return transactionService.getAllTransactions();
    }
}