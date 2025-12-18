package ma.emsi.billingservice;

import ma.emsi.billingservice.entities.Bill;
import ma.emsi.billingservice.entities.ProductItem;
import ma.emsi.billingservice.feign.CustomerRestClient;
import ma.emsi.billingservice.feign.ProductRestClient;
import ma.emsi.billingservice.model.Customer;
import ma.emsi.billingservice.model.Product;
import ma.emsi.billingservice.repository.BillRepository;
import ma.emsi.billingservice.repository.ProductItemRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.context.annotation.Bean;

import java.util.Date;
import java.util.Random;

@SpringBootApplication
@EnableFeignClients
public class BillingServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(BillingServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner start(BillRepository billRepository,
            ProductItemRepository productItemRepository,
            CustomerRestClient customerRestClient,
            ProductRestClient productRestClient) {
        return args -> {
            // Facture 1 - Client Hassan
            Customer customer1 = customerRestClient.getCustomerById(1L);
            Bill bill1 = billRepository.save(new Bill(null, new Date(), null, customer1.getId(), null));
            Product product1 = productRestClient.getProductById(1L);
            productItemRepository.save(new ProductItem(null, null, product1.getId(), product1.getPrice(), 2, bill1));
            Product product2 = productRestClient.getProductById(2L);
            productItemRepository.save(new ProductItem(null, null, product2.getId(), product2.getPrice(), 1, bill1));

            // Facture 2 - Client Mohamed
            Customer customer2 = customerRestClient.getCustomerById(2L);
            Bill bill2 = billRepository.save(new Bill(null, new Date(), null, customer2.getId(), null));
            Product product3 = productRestClient.getProductById(3L);
            productItemRepository.save(new ProductItem(null, null, product3.getId(), product3.getPrice(), 3, bill2));
            Product product4 = productRestClient.getProductById(4L);
            productItemRepository.save(new ProductItem(null, null, product4.getId(), product4.getPrice(), 1, bill2));

            // Facture 3 - Client Imane
            Customer customer3 = customerRestClient.getCustomerById(3L);
            Bill bill3 = billRepository.save(new Bill(null, new Date(), null, customer3.getId(), null));
            Product product5 = productRestClient.getProductById(5L);
            productItemRepository.save(new ProductItem(null, null, product5.getId(), product5.getPrice(), 2, bill3));
            Product product6 = productRestClient.getProductById(6L);
            productItemRepository.save(new ProductItem(null, null, product6.getId(), product6.getPrice(), 4, bill3));
            Product product7 = productRestClient.getProductById(7L);
            productItemRepository.save(new ProductItem(null, null, product7.getId(), product7.getPrice(), 2, bill3));

            // Facture 4 - Client Fatima
            Customer customer4 = customerRestClient.getCustomerById(4L);
            Bill bill4 = billRepository.save(new Bill(null, new Date(), null, customer4.getId(), null));
            Product product8 = productRestClient.getProductById(8L);
            productItemRepository.save(new ProductItem(null, null, product8.getId(), product8.getPrice(), 1, bill4));
            Product product9 = productRestClient.getProductById(9L);
            productItemRepository.save(new ProductItem(null, null, product9.getId(), product9.getPrice(), 2, bill4));

            // Facture 5 - Client Youssef
            Customer customer5 = customerRestClient.getCustomerById(5L);
            Bill bill5 = billRepository.save(new Bill(null, new Date(), null, customer5.getId(), null));
            Product product10 = productRestClient.getProductById(10L);
            productItemRepository.save(new ProductItem(null, null, product10.getId(), product10.getPrice(), 3, bill5));
            Product product11 = productRestClient.getProductById(11L);
            productItemRepository.save(new ProductItem(null, null, product11.getId(), product11.getPrice(), 2, bill5));
            Product product12 = productRestClient.getProductById(12L);
            productItemRepository.save(new ProductItem(null, null, product12.getId(), product12.getPrice(), 5, bill5));

            System.out.println("==> Bills initialized successfully!");
        };
    }
}
