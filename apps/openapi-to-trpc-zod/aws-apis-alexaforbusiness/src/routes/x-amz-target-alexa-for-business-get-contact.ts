import { initTRPC, TRPCError } from '@trpc/server'
import { GetContactRequestSchema, GetContactResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetContactRouter = t.router({
  postXAmzTargetAlexaForBusinessGetContact: t.procedure
    .input(GetContactRequestSchema)
    .output(GetContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
