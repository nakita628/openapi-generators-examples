import { initTRPC } from '@trpc/server'
import { crossBorderInvoicesRouter } from './cross-border-invoices'

const t = initTRPC.create()

export const appRouter = t.router({ crossBorderInvoices: crossBorderInvoicesRouter })
