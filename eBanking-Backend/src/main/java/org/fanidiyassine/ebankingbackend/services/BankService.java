package org.fanidiyassine.ebankingbackend.services;

import org.fanidiyassine.ebankingbackend.entities.BankAccount;
import org.fanidiyassine.ebankingbackend.entities.CurrentAccount;
import org.fanidiyassine.ebankingbackend.entities.SavingAccount;
import org.fanidiyassine.ebankingbackend.repositories.BankAccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class BankService {
    @Autowired
    private BankAccountRepository bankAccountRepository;
    public void consulter(){
        BankAccount bankAccount = bankAccountRepository.findById("b45f656d-2de8-40a9-bb62-439e89a33709").orElse(null);
        if(bankAccount!=null){
            System.out.println("***********************************");
            System.out.println(bankAccount.getId());
            System.out.println(bankAccount.getBalance());
            System.out.println(bankAccount.getCreatedAt());
            System.out.println(bankAccount.getStatus());
            System.out.println(bankAccount.getCustomer().getName());
            System.out.println(bankAccount.getClass().getSimpleName());
            if(bankAccount instanceof CurrentAccount){
                System.out.println("Over Draft => "+((CurrentAccount)bankAccount).getOverDraft());
            }
            else if(bankAccount instanceof SavingAccount){
                System.out.println("Rate => "+((SavingAccount)bankAccount).getInterestRate());
            }
            bankAccount.getAccountOperations().forEach(System.out::println);
        }
    }
}
