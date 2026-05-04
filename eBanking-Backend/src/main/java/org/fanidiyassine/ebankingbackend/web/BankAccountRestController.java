package org.fanidiyassine.ebankingbackend.web;

import lombok.AllArgsConstructor;
import org.fanidiyassine.ebankingbackend.dtos.AccountHistoryDTO;
import org.fanidiyassine.ebankingbackend.dtos.AccountOperationDTO;
import org.fanidiyassine.ebankingbackend.dtos.BankAccountDTO;
import org.fanidiyassine.ebankingbackend.exceptions.BankAccountNotFoundException;
import org.fanidiyassine.ebankingbackend.services.BankAccountService;
import org.fanidiyassine.ebankingbackend.services.BankAccountServiceImpl;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@AllArgsConstructor
public class BankAccountRestController {
    private BankAccountService bankAccountService;

    @GetMapping("/accounts/{accountId}")
    public BankAccountDTO getBankAccount(@PathVariable String accountId) throws BankAccountNotFoundException {
        return bankAccountService.getBankAccount(accountId);
    }

    @GetMapping("/accounts")
    public List<BankAccountDTO> getBankAccounts() {
        return bankAccountService.bankAccountList();
    }

    @GetMapping("/accounts/{accountId}/operations")
    public List<AccountOperationDTO> getHistory(@PathVariable String accountId){
        return bankAccountService.accountsHistory(accountId);
    }

    @GetMapping("/accounts/{accountId}/pageOperations")
    public AccountHistoryDTO getAccountHistory(
            @PathVariable String accountId,
            @RequestParam(name="page", defaultValue = "0") int page,
            @RequestParam(name = "size", defaultValue = "5") int size) throws BankAccountNotFoundException {
        return bankAccountService.getAccountHistory(accountId, page, size);
    }


}
