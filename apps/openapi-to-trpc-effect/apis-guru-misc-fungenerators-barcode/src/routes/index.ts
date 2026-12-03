import { initTRPC } from '@trpc/server'
import { barcodeRouter } from './barcode'

const t = initTRPC.create()

export const appRouter = t.router({ barcode: barcodeRouter })
