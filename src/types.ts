import z from 'zod';

export type ProductType = {
  id: number;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  sizes: string[];
  colors: string[];
  images: {
    [key: string]: string;
  };
};

export type CartProductType = Omit<ProductType, 'id'> & {
  id: string;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
};

export const shippingFormSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.email().min(2, 'Email is required'),
  phone: z
    .string()
    .min(7, 'Phone number must contain 7-10 digits')
    .max(10, 'Phone number must contain 7-10 digits')
    .regex(/^\d+$/, 'Phone number must contain only digits'),
  address: z.string().min(2, 'Address is required'),
  city: z.string().min(2, 'City is required'),
});

export type ShippingFormInputsType = z.infer<typeof shippingFormSchema>;

const isValidExpirationDate = (value: string): Boolean => {
  const [month, year] = value.split('/');
  const currentYear = new Date().getFullYear() % 100;
  const currentMonth = new Date().getMonth() + 1;
  return (
    parseInt(year) > currentYear ||
    (parseInt(year) === currentYear && parseInt(month) >= currentMonth)
  );
};

/**
 * Checks a number using the Luhn Algorithm (Mod 10) for basic validity.
 * @param {string} cardNumber - The cleaned (digits-only) card number string.
 * @returns {boolean} True if the number is Luhn valid, false otherwise.
 */
const isLuhnValid = (cardNumber: string): boolean => {
  let sum = 0;
  let double = false;

  // Iterate backward over the number string
  for (let i = cardNumber.length - 1; i >= 0; i--) {
    let digit = parseInt(cardNumber[i], 10);

    if (double) {
      digit *= 2;
      // If result is two digits (e.g., 12), subtract 9 (1+2=3, 12-9=3)
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    // Toggle the 'double' flag for the next iteration
    double = !double;
  }

  // The number is valid if the total sum is a multiple of 10
  return sum % 10 === 0;
};

export const paymentFormSchema = z.object({
  cardHolder: z.string().min(2, 'Card Holder name is required'),
  cardNumber: z
    .string()
    .min(16, 'Enter a valid card number')
    .max(16, 'Enter a valid card number')
    .refine(isLuhnValid, {
      message: 'Enter a valid card number',
    }),

  expirationDate: z
    .string()
    .regex(
      /^(0[1-9]|1[0-2])\/\d{2}/,
      'Expiration date must be in MM/YY format!'
    )
    .refine(isValidExpirationDate, {
      message: 'Card is expired',
    }),
  cvv: z.string().min(3, 'cvv is required').max(3, 'Enter a valid CVV'),
});

export type PaymentFormInputsType = z.infer<typeof paymentFormSchema>;

export type CartStoreType = {
  cart: CartProductType[];
  hasHydrated: boolean;
  addToCart: (product: CartProductType) => void;
  removeFromCart: (product: CartProductType) => void;
  clearCart: () => void;
};
