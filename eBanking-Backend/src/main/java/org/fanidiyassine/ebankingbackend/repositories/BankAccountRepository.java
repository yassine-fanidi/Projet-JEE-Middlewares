package org.fanidiyassine.ebankingbackend.repositories;

import org.fanidiyassine.ebankingbackend.entities.BankAccount;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BankAccountRepository extends JpaRepository<BankAccount,String> {
}
