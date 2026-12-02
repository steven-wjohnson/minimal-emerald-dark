package com.example.inventory;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

/**
 * Tracks items in a warehouse.
 *
 * @author Example
 * @since 1.0
 */
public class Inventory<T extends Item> implements Iterable<T> {
    private static final int MAX_ITEMS = 1_000;
    private final List<T> items = new ArrayList<>();

    public enum Status { IN_STOCK, LOW, OUT_OF_STOCK }

    @Override
    public java.util.Iterator<T> iterator() {
        return items.iterator();
    }

    /** Adds an item, returning false when full. */
    public boolean add(T item) {
        if (item == null || items.size() >= MAX_ITEMS) {
            return false;
        }
        items.add(item);
        return true;
    }

    public Optional<T> findBySku(String sku) {
        for (T item : items) {
            if (item.getSku().equals(sku)) return Optional.of(item);
        }
        return Optional.empty();
    }

    public Status statusOf(T item) {
        int count = item.getQuantity();
        try {
            return switch (count) {
                case 0 -> Status.OUT_OF_STOCK;
                default -> count < 10 ? Status.LOW : Status.IN_STOCK;
            };
        } catch (IllegalStateException e) {
            throw new RuntimeException("Unexpected state: " + e.getMessage(), e);
        }
    }
}
