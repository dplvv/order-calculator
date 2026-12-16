type DeliveryMethod = "pickup" | "courier";

interface Order {
  productName: string;
  unitPrice: number;
  quantity: number;
  deliveryMethod: DeliveryMethod;
  isUrgent: boolean;
}

const COURIER_FEE = 300;
const URGENCY_FEE = 500;

function calculateOrder(order: Order) {
  const subtotal = order.unitPrice * order.quantity;
  const deliveryCost = order.deliveryMethod === "courier" ? COURIER_FEE : 0;
  const urgencyFee = order.isUrgent ? URGENCY_FEE : 0;
  const total = subtotal + deliveryCost + urgencyFee;

  return { subtotal, deliveryCost, urgencyFee, total };
}

function printOrder(order: Order): void {
  const { subtotal, deliveryCost, urgencyFee, total } = calculateOrder(order);
  console.log(
    `${order.productName} | подытог: ${subtotal} | доставка: ${deliveryCost}` +
      ` | срочность: ${urgencyFee} | итого: ${total}`,
  );
}

const orders: Order[] = [
  {
    productName: "Набор стикеров",
    unitPrice: 250,
    quantity: 4,
    deliveryMethod: "pickup",
    isUrgent: false,
  },
  {
    productName: "Футболка",
    unitPrice: 1200,
    quantity: 2,
    deliveryMethod: "courier",
    isUrgent: true,
  },
];

for (const order of orders) {
  printOrder(order);
}
