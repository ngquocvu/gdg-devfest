import { FunctionDeclaration, Type } from '@google/genai';

// ------------------ Tool Function Implementations ------------------

// Mock function to get weather
function getWeather(location: string): object {
  if (location.toLowerCase().includes('hanoi')) {
    return { location: 'Hanoi', temperature: '15°C', condition: 'Cloudy' };
  } else if (location.toLowerCase().includes('bangkok')) {
    return {
      location: 'Bangkok',
      temperature: '22°C',
      condition: 'Sunny',
    };
  } else {
    return { location, temperature: '20°C', condition: 'Clear' };
  }
}

// Mock function to get order status
function getOrderStatus(orderId: string): object {
  const orderIdNumber = parseInt(orderId, 10);
  if (isNaN(orderIdNumber)) {
    return { orderId, status: 'Invalid Order ID format' };
  }
  if (orderIdNumber > 500) {
    return { orderId, status: 'Shipped' };
  } else {
    return { orderId, status: 'Processing' };
  }
}

// Mock function to exchange currency
function exchangeCurrency(amount: number, from: string, to: string): object {
  const rates: { [key: string]: number } = {
    'USD-EUR': 0.93,
    'USD-VND': 25458.5,
    'EUR-USD': 1.08,
    'EUR-VND': 27428.92,
    'VND-USD': 0.000039,
    'VND-EUR': 0.000036,
  };
  const rate = rates[`${from}-${to}`];
  if (rate) {
    return {
      amount: amount * rate,
      from: to,
      to: from,
      rate: rate,
    };
  } else {
    return { error: `Rate not found for ${from} to ${to}` };
  }
}

// ------------------ Tool Definitions and Mappings ------------------

// Mapping of function names to their implementations
export const toolImplementations: { [key: string]: (...args: any[]) => any } = {
  getWeather,
  getOrderStatus,
  exchangeCurrency,
};

// Gemini function declarations
export const functionDeclarations: FunctionDeclaration[] = [
  {
    name: 'getWeather',
    description: 'Get the current weather in a given location',
    parameters: {
      type: Type.OBJECT,
      properties: {
        location: {
          type: Type.STRING,
          description: 'The city, e.g. HCMC, Hanoi, Bangkok',
        },
      },
      required: ['location'],
    },
  },
  {
    name: 'getOrderStatus',
    description: 'Get the status of a customer order',
    parameters: {
      type: Type.OBJECT,
      properties: {
        orderId: {
          type: Type.STRING,
          description: 'The ID of the order to check.',
        },
      },
      required: ['orderId'],
    },
  },
  {
    name: 'exchangeCurrency',
    description: 'Exchange currency from one to another',
    parameters: {
      type: Type.OBJECT,
      properties: {
        amount: {
          type: Type.NUMBER,
          description: 'The amount of money to exchange.',
        },
        from: {
          type: Type.STRING,
          description: 'The currency to exchange from, e.g. USD, EUR, VND',
        },
        to: {
          type: Type.STRING,
          description: 'The currency to exchange to, e.g. USD, EUR, VND',
        },
      },
      required: ['amount', 'from', 'to'],
    },
  },
];
