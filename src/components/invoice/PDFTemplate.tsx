import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';
import { InvoiceData } from '@/types';
import { formatCurrency } from '@/lib/utils';

// Optional: Register a font if you want better typography
// Font.register({ family: 'Inter', src: 'https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2' });

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 10,
    fontFamily: 'Helvetica',
    color: '#333',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#666',
    textTransform: 'uppercase',
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  column: {
    flexDirection: 'column',
    width: '45%',
  },
  table: {
    display: 'flex',
    width: 'auto',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#eee',
    borderRightWidth: 0,
    borderBottomWidth: 0,
    marginBottom: 20,
  },
  tableRow: {
    margin: 'auto',
    flexDirection: 'row',
  },
  tableHeader: {
    backgroundColor: '#f9f9f9',
    fontWeight: 'bold',
  },
  tableCol: {
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#eee',
    borderLeftWidth: 0,
    borderTopWidth: 0,
    padding: 8,
  },
  colDescription: { width: '50%' },
  colQty: { width: '15%', textAlign: 'center' },
  colRate: { width: '15%', textAlign: 'right' },
  colAmount: { width: '20%', textAlign: 'right' },
  
  totalsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  totalsBox: {
    width: '30%',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  grandTotal: {
    borderTopWidth: 1,
    borderColor: '#eee',
    marginTop: 5,
    paddingTop: 5,
    fontSize: 14,
    fontWeight: 'bold',
  },
  notes: {
    marginTop: 40,
    borderTopWidth: 1,
    borderColor: '#eee',
    paddingTop: 10,
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: 'center',
    color: '#999',
    fontSize: 8,
  }
});

export function PDFTemplate({ data }: { data: InvoiceData }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>INVOICE</Text>
            <Text># {data.invoiceNumber}</Text>
          </View>
          <View style={{ textAlign: 'right' }}>
            <Text>Date: {data.date}</Text>
            <Text>Due Date: {data.dueDate}</Text>
          </View>
        </View>

        <View style={styles.grid}>
          <View style={styles.column}>
            <Text style={styles.sectionTitle}>From</Text>
            <Text style={{ fontWeight: 'bold' }}>{data.sender.name}</Text>
            <Text>{data.sender.email}</Text>
            <Text>{data.sender.address}</Text>
            {data.sender.city && <Text>{data.sender.city}, {data.sender.zip}</Text>}
            <Text>{data.sender.country}</Text>
          </View>
          <View style={styles.column}>
            <Text style={styles.sectionTitle}>To</Text>
            <Text style={{ fontWeight: 'bold' }}>{data.receiver.name}</Text>
            <Text>{data.receiver.email}</Text>
            <Text>{data.receiver.address}</Text>
            {data.receiver.city && <Text>{data.receiver.city}, {data.receiver.zip}</Text>}
            <Text>{data.receiver.country}</Text>
          </View>
        </View>

        <View style={styles.table}>
          <View style={[styles.tableRow, styles.tableHeader]}>
            <View style={[styles.tableCol, styles.colDescription]}><Text>Description</Text></View>
            <View style={[styles.tableCol, styles.colQty]}><Text>Qty</Text></View>
            <View style={[styles.tableCol, styles.colRate]}><Text>Rate</Text></View>
            <View style={[styles.tableCol, styles.colAmount]}><Text>Amount</Text></View>
          </View>
          {data.items.map((item, i) => (
            <View style={styles.tableRow} key={item.id}>
              <View style={[styles.tableCol, styles.colDescription]}><Text>{item.description || 'No description'}</Text></View>
              <View style={[styles.tableCol, styles.colQty]}><Text>{item.quantity}</Text></View>
              <View style={[styles.tableCol, styles.colRate]}><Text>{formatCurrency(item.rate, data.currency)}</Text></View>
              <View style={[styles.tableCol, styles.colAmount]}><Text>{formatCurrency(item.amount, data.currency)}</Text></View>
            </View>
          ))}
        </View>

        <View style={styles.totalsContainer}>
          <View style={styles.totalsBox}>
            <View style={styles.totalRow}>
              <Text>Subtotal</Text>
              <Text>{formatCurrency(data.subtotal, data.currency)}</Text>
            </View>
            <View style={styles.totalRow}>
              <Text>Tax ({data.taxRate}%)</Text>
              <Text>{formatCurrency(data.taxAmount, data.currency)}</Text>
            </View>
            <View style={[styles.totalRow, styles.grandTotal]}>
              <Text>Total</Text>
              <Text>{formatCurrency(data.total, data.currency)}</Text>
            </View>
          </View>
        </View>

        {data.notes && (
          <View style={styles.notes}>
            <Text style={styles.sectionTitle}>Notes</Text>
            <Text>{data.notes}</Text>
          </View>
        )}

        <Text style={styles.footer} render={({ pageNumber, totalPages }) => (
          `Page ${pageNumber} of ${totalPages}`
        )} fixed />
      </Page>
    </Document>
  );
}
