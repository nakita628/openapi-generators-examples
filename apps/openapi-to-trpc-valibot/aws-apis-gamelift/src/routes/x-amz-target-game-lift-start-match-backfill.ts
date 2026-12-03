import { initTRPC, TRPCError } from '@trpc/server'
import { StartMatchBackfillInputSchema, StartMatchBackfillOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftStartMatchBackfillRouter = t.router({
  postXAmzTargetGameLiftStartMatchBackfill: t.procedure
    .input(StartMatchBackfillInputSchema)
    .output(StartMatchBackfillOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
