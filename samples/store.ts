import { EventEmitter } from "events";
import type { User } from "./types";

export interface CartItem {
  readonly id: string;
  name: string;
  price: number;
  quantity?: number;
}

export enum Currency {
  USD = "USD",
  EUR = "EUR",
}

type Listener<T> = (payload: T) => void;

const TAX_RATE = 0.0825;

/** A tiny observable shopping cart. */
export class Cart<T extends CartItem = CartItem> extends EventEmitter {
  private items = new Map<string, T>();
  static readonly MAX_SIZE = 50;

  constructor(private readonly owner: User, public currency = Currency.USD) {
    super();
  }

  add(item: T): this {
    if (this.items.size >= Cart.MAX_SIZE) {
      throw new Error(`Cart is full for ${this.owner.name}`);
    }
    this.items.set(item.id, { ...item, quantity: item.quantity ?? 1 });
    this.emit("change", item);
    return this;
  }

  get total(): number {
    let sum = 0;
    for (const { price, quantity = 1 } of this.items.values()) {
      sum += price * quantity;
    }
    return Math.round(sum * (1 + TAX_RATE) * 100) / 100;
  }

  async checkout(pay: (amount: number) => Promise<boolean>): Promise<boolean> {
    try {
      const ok = await pay(this.total);
      if (!ok) return false;
      this.items.clear();
      return true;
    } catch (err: unknown) {
      console.error(err instanceof Error ? err.message : err);
      return false;
    }
  }
}

export const onChange = <T,>(cart: Cart, fn: Listener<T>): void => {
  cart.on("change", fn);
};

const pattern = /^[a-z0-9-]+\d{2,}$/i;
export const isSku = (value: string | null): boolean => value !== null && pattern.test(value);
