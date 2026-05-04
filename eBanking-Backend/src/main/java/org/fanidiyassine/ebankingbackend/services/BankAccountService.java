package org.fanidiyassine.ebankingbackend.services;

import org.fanidiyassine.ebankingbackend.dtos.CustomerDTO;
import org.fanidiyassine.ebankingbackend.entities.BankAccount;
import org.fanidiyassine.ebankingbackend.entities.CurrentAccount;
import org.fanidiyassine.ebankingbackend.entities.Customer;
import org.fanidiyassine.ebankingbackend.entities.SavingAccount;
import org.fanidiyassine.ebankingbackend.exceptions.BalanceNotSufficientException;
import org.fanidiyassine.ebankingbackend.exceptions.BankAccountNotFoundException;
import org.fanidiyassine.ebankingbackend.exceptions.CustomerNotFoundException;

import java.util.List;

public interface BankAccountService {
    CustomerDTO saveCustomer(CustomerDTO customerDTO);
    CurrentAccount saveCurrentBankAccount(double initialBalance, double overDraft, Long customerId) throws CustomerNotFoundException;
    SavingAccount saveSavingBankAccount(double initialBalance, double interestRate, Long customerId) throws CustomerNotFoundException;
    List<CustomerDTO> listCustomers();
    BankAccount getBankAccount(String id) throws BankAccountNotFoundException;
    void debit(String accountId, double amount, String description) throws BankAccountNotFoundException, BalanceNotSufficientException;
    void credit(String accountId, double amount, String description) throws BankAccountNotFoundException;
    void transfer(String accountIdSource, String accountIdDestination, double amount) throws BankAccountNotFoundException, BalanceNotSufficientException;
    List<BankAccount> bankAccountList();

    List<BankAccount> bankAccountListByCustomerId(Long customerId);

    CustomerDTO getCustomer(Long customerId) throws CustomerNotFoundException;

    CustomerDTO updateCustomer(CustomerDTO customerDTO);

    void deleteCustomer(Long customerId);
}
