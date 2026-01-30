import { useState, useEffect } from 'react';
import { InvoiceData, LineItem } from '@/types';

const EMPTY_INVOICE: InvoiceData = {
  id: crypto.randomUUID(),
  invoiceNumber: 'INV-001',
  date: new Date().toISOString().split('T')[0],
  dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  sender: { name: '', email: '', address: '', city: '', zip: '', country: '' },
  receiver: { name: '', email: '', address: '', city: '', zip: '', country: '' },
  items: [
    { id: crypto.randomUUID(), description: '', quantity: 1, rate: 0, amount: 0 }
  ],
  subtotal: 0,
  taxRate: 0,
  taxAmount: 0,
  total: 0,
  currency: 'USD',
  notes: '',
};

export const useInvoice = () => {
  const [invoice, setInvoice] = useState<InvoiceData>(() => {
    const saved = localStorage.getItem('invoice-draft');
    return saved ? JSON.parse(saved) : EMPTY_INVOICE;
  });

  useEffect(() => {
    const subtotal = invoice.items.reduce((acc, item) => acc + item.amount, 0);
    const taxAmount = (subtotal * invoice.taxRate) / 100;
    const total = subtotal + taxAmount;

    if (
      subtotal !== invoice.subtotal ||
      taxAmount !== invoice.taxAmount ||
      total !== invoice.total
    ) {
      setInvoice((prev) => ({ ...prev, subtotal, taxAmount, total }));
    }
    
    localStorage.setItem('invoice-draft', JSON.stringify(invoice));
  }, [invoice.items, invoice.taxRate, invoice.subtotal, invoice.taxAmount, invoice.total]);

  const updateInvoice = (updates: Partial<InvoiceData>) => {
    setInvoice((prev) => ({ ...prev, ...updates }));
  };

  const updateEntity = (type: 'sender' | 'receiver', updates: Partial<InvoiceData['sender']>) => {
    setInvoice((prev) => ({
      ...prev,
      [type]: { ...prev[type], ...updates },
    }));
  };

  const addItem = () => {
    const newItem: LineItem = {
      id: crypto.randomUUID(),
      description: '',
      quantity: 1,
      rate: 0,
      amount: 0,
    };
    setInvoice((prev) => ({ ...prev, items: [...prev.items, newItem] }));
  };

  const removeItem = (id: string) => {
    setInvoice((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));
  };

  const updateItem = (id: string, updates: Partial<LineItem>) => {
    setInvoice((prev) => ({
      ...prev,
      items: prev.items.map((item) => {
        if (item.id === id) {
          const updatedItem = { ...item, ...updates };
          updatedItem.amount = updatedItem.quantity * updatedItem.rate;
          return updatedItem;
        }
        return item;
      }),
    }));
  };

  const resetInvoice = () => {
    setInvoice({ ...EMPTY_INVOICE, id: crypto.randomUUID() });
  };

  const loadSampleData = () => {
    const sampleInvoice: InvoiceData = {
      id: crypto.randomUUID(),
      invoiceNumber: 'INV-2024-001',
      date: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      sender: {
        name: 'Acme Corp',
        email: 'billing@acme.com',
        address: '123 Business Way',
        city: 'Tech City',
        zip: '10101',
        country: 'United States'
      },
      receiver: {
        name: 'John Doe',
        email: 'john@example.com',
        address: '456 residential lane',
        city: 'Happy Valley',
        zip: '20202',
        country: 'United States'
      },
      items: [
        { id: crypto.randomUUID(), description: 'Web Development Services', quantity: 1, rate: 2500, amount: 2500 },
        { id: crypto.randomUUID(), description: 'UI/UX Design', quantity: 10, rate: 150, amount: 1500 },
        { id: crypto.randomUUID(), description: 'Logo Design', quantity: 1, rate: 500, amount: 500 },
      ],
      subtotal: 4500,
      taxRate: 10,
      taxAmount: 450,
      total: 4950,
      currency: 'USD',
      notes: 'Payment terms: 14 days. Thank you for your business!'
    };
    setInvoice(sampleInvoice);
  };

  return {
    invoice,
    updateInvoice,
    updateEntity,
    addItem,
    removeItem,
    updateItem,
    resetInvoice,
    loadSampleData,
  };
};
