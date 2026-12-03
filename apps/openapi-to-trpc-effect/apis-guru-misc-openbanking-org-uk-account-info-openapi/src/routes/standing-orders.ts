import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OBReadStandingOrder6Schema } from '../components'

const t = initTRPC.create()

export const standingOrdersRouter = t.router({
  getStandingOrders: t.procedure
    .output(Schema.toStandardSchemaV1(OBReadStandingOrder6Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
