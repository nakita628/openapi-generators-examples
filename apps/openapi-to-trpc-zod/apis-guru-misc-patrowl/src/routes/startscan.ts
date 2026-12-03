import { initTRPC, TRPCError } from '@trpc/server'
import { ApiResponseSchema, ScanDefinitionSchema } from '../components'

const t = initTRPC.create()

export const startscanRouter = t.router({
  postStartscan: t.procedure
    .input(ScanDefinitionSchema)
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
