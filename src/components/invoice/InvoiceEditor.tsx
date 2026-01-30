import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Check, ChevronsUpDown } from 'lucide-react';
import { LineItemsTable } from './LineItemsTable';
import { InvoiceData } from '@/types';
import { CURRENCIES, formatCurrency, cn } from '@/lib/utils';
import * as React from 'react';

interface InvoiceEditorProps {
  data: InvoiceData;
  onUpdate: (updates: Partial<InvoiceData>) => void;
  onUpdateEntity: (type: 'sender' | 'receiver', updates: Partial<InvoiceData['sender']>) => void;
  onAddItem: () => void;
  onRemoveItem: (id: string) => void;
  onUpdateItem: (id: string, updates: Partial<InvoiceData['items'][0]>) => void;
}

export function InvoiceEditor({
  data,
  onUpdate,
  onUpdateEntity,
  onAddItem,
  onRemoveItem,
  onUpdateItem,
}: InvoiceEditorProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="space-y-6 pb-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Invoice Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="invoiceNumber">Invoice #</Label>
                <Input
                  id="invoiceNumber"
                  value={data.invoiceNumber}
                  onChange={(e) => onUpdate({ invoiceNumber: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currency">Currency</Label>
                <Popover open={open} onOpenChange={setOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      role="combobox"
                      aria-expanded={open}
                      className="w-full justify-between font-normal"
                    >
                      {data.currency
                        ? `${CURRENCIES.find((c) => c.code === data.currency)?.flag} ${data.currency}`
                        : "Select currency..."}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
                    <Command>
                      <CommandInput placeholder="Search currency..." />
                      <CommandList>
                        <CommandEmpty>No currency found.</CommandEmpty>
                        <CommandGroup>
                          {CURRENCIES.map((curr) => (
                            <CommandItem
                              key={curr.code}
                              value={`${curr.code} ${curr.name}`}
                              onSelect={() => {
                                onUpdate({ currency: curr.code });
                                setOpen(false);
                              }}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  data.currency === curr.code ? "opacity-100" : "opacity-0"
                                )}
                              />
                              {curr.flag} {curr.code}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={data.date}
                  onChange={(e) => onUpdate({ date: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dueDate">Due Date</Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={data.dueDate}
                  onChange={(e) => onUpdate({ dueDate: e.target.value })}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">{formatCurrency(data.subtotal, data.currency)}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="taxRate" className="text-muted-foreground shrink-0">Tax Rate (%)</Label>
              <Input
                id="taxRate"
                type="number"
                className="w-24 text-right"
                value={data.taxRate}
                onChange={(e) => onUpdate({ taxRate: Number(e.target.value) })}
              />
            </div>
            <div className="flex justify-between text-sm border-t pt-2">
              <span className="text-muted-foreground">Tax Amount</span>
              <span className="font-medium">{formatCurrency(data.taxAmount, data.currency)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold border-t pt-2">
              <span>Total</span>
              <span>{formatCurrency(data.total, data.currency)}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Bill From</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Business Name</Label>
              <Input
                value={data.sender.name}
                onChange={(e) => onUpdateEntity('sender', { name: e.target.value })}
                placeholder="Your Company"
              />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                type="email"
                value={data.sender.email}
                onChange={(e) => onUpdateEntity('sender', { email: e.target.value })}
                placeholder="hello@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label>Address</Label>
              <Textarea
                value={data.sender.address}
                onChange={(e) => onUpdateEntity('sender', { address: e.target.value })}
                placeholder="123 Business St"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Bill To</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Client Name</Label>
              <Input
                value={data.receiver.name}
                onChange={(e) => onUpdateEntity('receiver', { name: e.target.value })}
                placeholder="Client Name"
              />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                type="email"
                value={data.receiver.email}
                onChange={(e) => onUpdateEntity('receiver', { email: e.target.value })}
                placeholder="client@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label>Address</Label>
              <Textarea
                value={data.receiver.address}
                onChange={(e) => onUpdateEntity('receiver', { address: e.target.value })}
                placeholder="456 Client Rd"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Line Items</CardTitle>
        </CardHeader>
        <CardContent>
          <LineItemsTable
            items={data.items}
            currency={data.currency}
            onUpdateItem={onUpdateItem}
            onRemoveItem={onRemoveItem}
            onAddItem={onAddItem}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            value={data.notes}
            onChange={(e) => onUpdate({ notes: e.target.value })}
            placeholder="Additional information, bank details, etc."
            className="min-h-[100px]"
          />
        </CardContent>
      </Card>
    </div>
  );
}
