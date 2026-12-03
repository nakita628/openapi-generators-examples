import { initTRPC } from '@trpc/server'
import { shipmentRouter } from './shipment'
import { shippingQuoteRouter } from './shipping-quote'

const t = initTRPC.create()

export const appRouter = t.router({ shipment: shipmentRouter, shippingQuote: shippingQuoteRouter })
