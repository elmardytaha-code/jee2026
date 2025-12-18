package ma.emsi.inventoryservice.projection;

import ma.emsi.inventoryservice.entities.Product;
import org.springframework.data.rest.core.config.Projection;

@Projection(name = "fullProduct", types = Product.class)
public interface ProductProjection {
    Long getId();

    String getName();

    Double getPrice();

    Integer getQuantity();
}
