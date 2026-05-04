package org.fanidiyassine.ebankingbackend.dtos;

import lombok.Data;
import org.fanidiyassine.ebankingbackend.entities.BankAccount;
import org.fanidiyassine.ebankingbackend.entities.SavingAccount;

@Data
public class BankAccountDTO {
    private String type;
}
