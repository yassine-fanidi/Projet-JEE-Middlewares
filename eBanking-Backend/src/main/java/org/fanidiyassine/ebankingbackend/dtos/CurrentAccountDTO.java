package org.fanidiyassine.ebankingbackend.dtos;

import lombok.Data;
import org.fanidiyassine.ebankingbackend.enums.AccountStatus;

import java.util.Date;

@Data
public class CurrentAccountDTO extends BankAccountDTO {
    private  String id;
    private double balance;
    private Date createdAt;
    private AccountStatus status;
    private CustomerDTO customerDTO;
    private double overDraft;
}
