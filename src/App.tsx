import { PDFDownloadLink, PDFViewer } from '@react-pdf/renderer';
import { Download, RefreshCcw, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { InvoiceEditor } from '@/components/invoice/InvoiceEditor';
import { PDFTemplate } from '@/components/invoice/PDFTemplate';
import { useInvoice } from '@/hooks/useInvoice';

export default function App() {
  const {
    invoice,
    updateInvoice,
    updateEntity,
    addItem,
    removeItem,
    updateItem,
    resetInvoice,
    loadSampleData,
  } = useInvoice();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-10 bg-white border-b px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="h-6 w-6 text-blue-600" />
          <h1 className="text-xl font-bold tracking-tight">Invoice Generator</h1>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={loadSampleData}>
            Load Sample
          </Button>
          <Button variant="outline" size="sm" onClick={resetInvoice}>
            <RefreshCcw className="mr-2 h-4 w-4" /> Reset
          </Button>
          <PDFDownloadLink
            document={<PDFTemplate data={invoice} />}
            fileName={`${invoice.invoiceNumber || 'invoice'}.pdf`}
          >
            {({ loading }) => (
              <Button size="sm" disabled={loading} className="bg-blue-600 hover:bg-blue-700">
                <Download className="mr-2 h-4 w-4" />
                {loading ? 'Preparing...' : 'Download PDF'}
              </Button>
            )}
          </PDFDownloadLink>
        </div>
      </header>

      <main className="container mx-auto py-8 px-4 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Editor</h2>
          </div>
          <InvoiceEditor
            data={invoice}
            onUpdate={updateInvoice}
            onUpdateEntity={updateEntity}
            onAddItem={addItem}
            onRemoveItem={removeItem}
            onUpdateItem={updateItem}
          />
        </section>

        <section className="space-y-6 lg:sticky lg:top-24 h-fit">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Preview (PDF)</h2>
          </div>
          <div className="bg-white rounded-lg border shadow-sm overflow-hidden aspect-[1/1.414] w-full">
            <PDFViewer width="100%" height="100%" showToolbar={false} className="border-none">
              <PDFTemplate data={invoice} />
            </PDFViewer>
          </div>
          <p className="text-xs text-center text-muted-foreground">
            The preview above is a live representation of the final PDF.
          </p>
        </section>
      </main>
    </div>
  );
}
