package ma.emsi.inventoryservice;

import ma.emsi.inventoryservice.entities.Product;
import ma.emsi.inventoryservice.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class InventoryServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(InventoryServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner start(ProductRepository productRepository) {
        return args -> {
            productRepository.save(new Product(null, "Ordinateur Portable HP", 8500.0, 15));
            productRepository.save(new Product(null, "Imprimante Canon", 1200.0, 25));
            productRepository.save(new Product(null, "Smartphone Samsung Galaxy", 3500.0, 50));
            productRepository.save(new Product(null, "Tablette iPad Air", 6500.0, 20));
            productRepository.save(new Product(null, "Écran Dell 27 pouces", 2800.0, 30));
            productRepository.save(new Product(null, "Clavier Mécanique Logitech", 850.0, 40));
            productRepository.save(new Product(null, "Souris Gaming Razer", 450.0, 60));
            productRepository.save(new Product(null, "Casque Audio Sony WH-1000XM5", 3200.0, 35));
            productRepository.save(new Product(null, "Disque SSD 1To Samsung", 950.0, 45));
            productRepository.save(new Product(null, "Webcam Logitech C920", 750.0, 55));
            productRepository.save(new Product(null, "Routeur WiFi 6 TP-Link", 650.0, 25));
            productRepository.save(new Product(null, "Chargeur USB-C Anker", 280.0, 100));
            productRepository.findAll().forEach(System.out::println);
        };
    }
}
