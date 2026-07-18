package repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import entity.Transaction;
import org.springframework.data.jpa.repository.Query;
@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {
	@Query("SELECT COALESCE(SUM(t.amount),0) FROM Transaction t WHERE t.type='Income'")
    Double getTotalIncome();

    @Query("SELECT COALESCE(SUM(t.amount),0) FROM Transaction t WHERE t.type='Expense'")
    Double getTotalExpense();

    @Query("SELECT COUNT(t) FROM Transaction t")
    Long getTotalTransactions();

}