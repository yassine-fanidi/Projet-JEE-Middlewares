package org.fanidiyassine.ebankingbackend.repositories;

import org.fanidiyassine.ebankingbackend.entities.AccountOperation;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AccountOperationRepository extends JpaRepository<AccountOperation,Long> {
}
