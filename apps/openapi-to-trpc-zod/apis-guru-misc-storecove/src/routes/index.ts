import { initTRPC } from '@trpc/server'
import { discoveryRouter } from './discovery'
import { documentSubmissionsRouter } from './document-submissions'
import { invoiceSubmissionsRouter } from './invoice-submissions'
import { legalEntitiesRouter } from './legal-entities'
import { purchaseInvoicesRouter } from './purchase-invoices'
import { receivedDocumentsRouter } from './received-documents'
import { webhookInstancesRouter } from './webhook-instances'

const t = initTRPC.create()

export const appRouter = t.router({
  discovery: discoveryRouter,
  documentSubmissions: documentSubmissionsRouter,
  invoiceSubmissions: invoiceSubmissionsRouter,
  legalEntities: legalEntitiesRouter,
  purchaseInvoices: purchaseInvoicesRouter,
  receivedDocuments: receivedDocumentsRouter,
  webhookInstances: webhookInstancesRouter,
})
