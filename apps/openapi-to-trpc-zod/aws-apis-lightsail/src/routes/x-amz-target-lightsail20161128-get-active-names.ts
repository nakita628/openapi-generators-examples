import { initTRPC, TRPCError } from '@trpc/server'
import { GetActiveNamesRequestSchema, GetActiveNamesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetActiveNamesRouter = t.router({
  postXAmzTargetLightsail20161128GetActiveNames: t.procedure
    .input(GetActiveNamesRequestSchema)
    .output(GetActiveNamesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
