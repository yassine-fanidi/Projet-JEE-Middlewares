package org.fanidiyassine.ebankingbackend.dtos;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.fanidiyassine.ebankingbackend.entities.AccountOperation;
import org.fanidiyassine.ebankingbackend.entities.BankAccount;
import org.fanidiyassine.ebankingbackend.entities.Customer;
import org.fanidiyassine.ebankingbackend.enums.AccountStatus;

import java.util.Date;
import java.util.List;

@Data
public class SavingAccountDTO extends BankAccountDTO {
    private  String id;
    private double balance;
    private Date createdAt;
    private AccountStatus status;
    private CustomerDTO customerDTO;
    private double interestRate;
}
