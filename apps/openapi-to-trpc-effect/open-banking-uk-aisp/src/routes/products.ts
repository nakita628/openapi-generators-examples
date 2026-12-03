import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OBReadProduct2Schema } from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure.output(Schema.toStandardSchemaV1(OBReadProduct2Schema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
