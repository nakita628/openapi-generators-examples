import { initTRPC, TRPCError } from '@trpc/server'
import { EnableServiceRequestSchema, EnableServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const enableserviceRouter = t.router({
  postEnableservice: t.procedure
    .input(EnableServiceRequestSchema)
    .output(EnableServiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
