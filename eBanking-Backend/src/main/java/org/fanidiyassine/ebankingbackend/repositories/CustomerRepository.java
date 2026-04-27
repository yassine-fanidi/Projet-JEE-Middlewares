package org.fanidiyassine.ebankingbackend.repositories;

import org.fanidiyassine.ebankingbackend.entities.Customer;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomerRepository extends JpaRepository<Customer,Long> {
}
