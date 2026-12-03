import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteQueuedSavingsPlanResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteQueuedSavingsPlanRouter = t.router({
  postDeleteQueuedSavingsPlan: t.procedure
    .input(
      v.object({ savingsPlanId: v.pipe(v.string(), v.description('The ID of the Savings Plan.')) }),
    )
    .output(DeleteQueuedSavingsPlanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
