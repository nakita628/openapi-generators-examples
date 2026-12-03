import { initTRPC, TRPCError } from '@trpc/server'
import { OBReadProduct2Schema } from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure.output(OBReadProduct2Schema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
