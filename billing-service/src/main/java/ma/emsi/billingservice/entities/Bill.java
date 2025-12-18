package ma.emsi.billingservice.entities;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import ma.emsi.billingservice.model.Customer;

import java.util.Collection;
import java.util.Date;

@Entity
public class Bill {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Date billingDate;
    @Transient
    private Customer customer;
    private Long customerId;
    @OneToMany(mappedBy = "bill")
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private Collection<ProductItem> productItems;

    public Bill() {
    }

    public Bill(Long id, Date billingDate, Customer customer, Long customerId, Collection<ProductItem> productItems) {
        this.id = id;
        this.billingDate = billingDate;
        this.customer = customer;
        this.customerId = customerId;
        this.productItems = productItems;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Date getBillingDate() {
        return billingDate;
    }

    public void setBillingDate(Date billingDate) {
        this.billingDate = billingDate;
    }

    public Customer getCustomer() {
        return customer;
    }

    public void setCustomer(Customer customer) {
        this.customer = customer;
    }

    public Long getCustomerId() {
        return customerId;
    }

    public void setCustomerId(Long customerId) {
        this.customerId = customerId;
    }

    public Collection<ProductItem> getProductItems() {
        return productItems;
    }

    public void setProductItems(Collection<ProductItem> productItems) {
        this.productItems = productItems;
    }
}
