import { initTRPC, TRPCError } from '@trpc/server'
import { ConsentEventsGetRequestSchema, ConsentEventsGetResponseSchema } from '../components'

const t = initTRPC.create()

export const consentRouter = t.router({
  postConsentEventsGet: t.procedure
    .input(ConsentEventsGetRequestSchema)
    .output(ConsentEventsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
