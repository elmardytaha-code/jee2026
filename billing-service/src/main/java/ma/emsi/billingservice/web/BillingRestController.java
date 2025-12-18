package ma.emsi.billingservice.web;

import ma.emsi.billingservice.entities.Bill;
import ma.emsi.billingservice.entities.ProductItem;
import ma.emsi.billingservice.feign.CustomerRestClient;
import ma.emsi.billingservice.feign.ProductRestClient;
import ma.emsi.billingservice.model.Customer;
import ma.emsi.billingservice.model.Product;
import ma.emsi.billingservice.repository.BillRepository;
import ma.emsi.billingservice.repository.ProductItemRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")
public class BillingRestController {
    private BillRepository billRepository;
    private ProductItemRepository productItemRepository;
    private CustomerRestClient customerRestClient;
    private ProductRestClient productRestClient;

    public BillingRestController(BillRepository billRepository,
            ProductItemRepository productItemRepository,
            CustomerRestClient customerRestClient,
            ProductRestClient productRestClient) {
        this.billRepository = billRepository;
        this.productItemRepository = productItemRepository;
        this.customerRestClient = customerRestClient;
        this.productRestClient = productRestClient;
    }

    @GetMapping("/bills")
    public List<Bill> findAllBills() {
        List<Bill> bills = billRepository.findAll();
        bills.forEach(bill -> {
            bill.setCustomer(customerRestClient.getCustomerById(bill.getCustomerId()));
        });
        return bills;
    }

    @GetMapping("/bills/{id}")
    public Bill findBillById(@PathVariable Long id) {
        Bill bill = billRepository.findById(id).orElseThrow(() -> new RuntimeException("Bill not found"));
        Customer customer = customerRestClient.getCustomerById(bill.getCustomerId());
        bill.setCustomer(customer);
        return bill;
    }

    @GetMapping("/bills/{id}/full")
    public Bill getFullBill(@PathVariable Long id) {
        Bill bill = billRepository.findById(id).orElseThrow(() -> new RuntimeException("Bill not found"));
        Customer customer = customerRestClient.getCustomerById(bill.getCustomerId());
        bill.setCustomer(customer);
        bill.getProductItems().forEach(pi -> {
            Product product = productRestClient.getProductById(pi.getProductId());
            pi.setProduct(product);
        });
        return bill;
    }

    @GetMapping("/bills/customer/{customerId}")
    public List<Bill> findBillsByCustomer(@PathVariable Long customerId) {
        List<Bill> bills = billRepository.findByCustomerId(customerId);
        Customer customer = customerRestClient.getCustomerById(customerId);
        bills.forEach(bill -> bill.setCustomer(customer));
        return bills;
    }
}
