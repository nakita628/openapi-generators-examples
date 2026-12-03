import { initTRPC, TRPCError } from '@trpc/server'
import { ApplicationGetRequestSchema, ApplicationGetResponseSchema } from '../components'

const t = initTRPC.create()

export const applicationRouter = t.router({
  postApplicationGet: t.procedure
    .input(ApplicationGetRequestSchema)
    .output(ApplicationGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
