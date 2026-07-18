package service;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import repository.TransactionRepository;

@Service
public class DashboardServiceImpl implements DashboardService {

    @Autowired
    private TransactionRepository transactionRepository;

    @Override
    public Map<String, Object> getDashboard() {

        Double income = transactionRepository.getTotalIncome();
        Double expense = transactionRepository.getTotalExpense();
        Long transactions = transactionRepository.getTotalTransactions();

        if (income == null)
            income = 0.0;

        if (expense == null)
            expense = 0.0;

        if (transactions == null)
            transactions = 0L;

        Double balance = income - expense;

        Map<String, Object> data = new HashMap<>();

        data.put("income", income);
        data.put("expense", expense);
        data.put("balance", balance);
        data.put("transactions", transactions);

        return data;
    }
}