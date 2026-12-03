import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteQueuedSavingsPlanResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteQueuedSavingsPlanRouter = t.router({
  postDeleteQueuedSavingsPlan: t.procedure
    .input(
      z.object({ savingsPlanId: z.string().meta({ description: 'The ID of the Savings Plan.' }) }),
    )
    .output(DeleteQueuedSavingsPlanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
