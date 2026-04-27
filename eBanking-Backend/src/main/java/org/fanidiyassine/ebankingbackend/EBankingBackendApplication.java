package org.fanidiyassine.ebankingbackend;

import org.fanidiyassine.ebankingbackend.entities.AccountOperation;
import org.fanidiyassine.ebankingbackend.entities.CurrentAccount;
import org.fanidiyassine.ebankingbackend.entities.Customer;
import org.fanidiyassine.ebankingbackend.entities.SavingAccount;
import org.fanidiyassine.ebankingbackend.enums.AccountStatus;
import org.fanidiyassine.ebankingbackend.enums.OperationType;
import org.fanidiyassine.ebankingbackend.repositories.AccountOperationRepository;
import org.fanidiyassine.ebankingbackend.repositories.BankAccountRepository;
import org.fanidiyassine.ebankingbackend.repositories.CustomerRepository;
import org.fanidiyassine.ebankingbackend.services.BankService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.util.Date;
import java.util.UUID;
import java.util.stream.Stream;

@SpringBootApplication
public class EBankingBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(EBankingBackendApplication.class, args);
    }

    @Bean
    CommandLineRunner commandLineRunner(BankService bankService) {
        return args -> {
            bankService.consulter();
        };
    }

    //@Bean
    CommandLineRunner start(CustomerRepository customerRepository, BankAccountRepository bankAccountRepository, AccountOperationRepository accountOperationRepository){
        return args -> {
            Stream.of("Hassan", "Yassine", "Aicha").forEach(name -> {
                Customer customer = new Customer();
                customer.setName(name);
                customer.setEmail(name+"@gmail.com");
                customerRepository.save(customer);
            });
            customerRepository.findAll().forEach(
                    customer -> {
                        CurrentAccount currentAccount = new CurrentAccount();
                        currentAccount.setId(UUID.randomUUID().toString());
                        currentAccount.setBalance(Math.random()*90000);
                        currentAccount.setCreatedAt(new Date());
                        currentAccount.setStatus(AccountStatus.CREATED);
                        currentAccount.setCustomer(customer);
                        currentAccount.setOverDraft(9000);
                        bankAccountRepository.save(currentAccount);

                        SavingAccount savingAccount = new SavingAccount();
                        savingAccount.setId(UUID.randomUUID().toString());
                        savingAccount.setBalance(Math.random()*90000);
                        savingAccount.setCreatedAt(new Date());
                        savingAccount.setStatus(AccountStatus.CREATED);
                        savingAccount.setCustomer(customer);
                        savingAccount.setInterestRate(5.5);
                        bankAccountRepository.save(savingAccount);
                    }
            );
            bankAccountRepository.findAll().forEach(
                    account -> {
                        for (int i=0; i<5; i++) {
                           AccountOperation accountOperation = new AccountOperation();
                           accountOperation.setOprationDate(new Date());
                           accountOperation.setAmount(Math.random()*12000);
                           accountOperation.setType(Math.random()>0.5? OperationType.DEBIT:OperationType.CREDIT);
                           accountOperation.setBankAccount(account);
                           accountOperationRepository.save(accountOperation);
                        }
                    }
            );
        };
    }
}
