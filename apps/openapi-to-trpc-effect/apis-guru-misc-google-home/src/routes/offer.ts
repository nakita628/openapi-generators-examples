import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { Example12Schema } from '../components'

const t = initTRPC.create()

export const offerRouter = t.router({
  getOffer: t.procedure.output(Schema.toStandardSchemaV1(Example12Schema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
