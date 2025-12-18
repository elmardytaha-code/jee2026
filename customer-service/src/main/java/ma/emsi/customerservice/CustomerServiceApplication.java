package ma.emsi.customerservice;

import ma.emsi.customerservice.entities.Customer;
import ma.emsi.customerservice.repository.CustomerRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class CustomerServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(CustomerServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner start(CustomerRepository customerRepository) {
        return args -> {
            customerRepository.save(new Customer(null, "Hassan Alami", "hassan.alami@gmail.com"));
            customerRepository.save(new Customer(null, "Mohamed Benali", "mohamed.benali@gmail.com"));
            customerRepository.save(new Customer(null, "Imane Fassi", "imane.fassi@gmail.com"));
            customerRepository.save(new Customer(null, "Fatima Zahra El Idrissi", "fatima.elidrissi@gmail.com"));
            customerRepository.save(new Customer(null, "Youssef Tazi", "youssef.tazi@gmail.com"));
            customerRepository.save(new Customer(null, "Khadija Bennani", "khadija.bennani@gmail.com"));
            customerRepository.save(new Customer(null, "Omar Cherkaoui", "omar.cherkaoui@gmail.com"));
            customerRepository.save(new Customer(null, "Salma Amrani", "salma.amrani@gmail.com"));
            customerRepository.save(new Customer(null, "Ahmed Mansouri", "ahmed.mansouri@gmail.com"));
            customerRepository.save(new Customer(null, "Nadia Berrada", "nadia.berrada@gmail.com"));
            customerRepository.findAll().forEach(System.out::println);
        };
    }
}
