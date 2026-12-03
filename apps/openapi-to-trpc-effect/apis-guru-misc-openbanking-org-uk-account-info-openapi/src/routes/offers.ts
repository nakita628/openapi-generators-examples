import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OBReadOffer1Schema } from '../components'

const t = initTRPC.create()

export const offersRouter = t.router({
  getOffers: t.procedure.output(Schema.toStandardSchemaV1(OBReadOffer1Schema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
