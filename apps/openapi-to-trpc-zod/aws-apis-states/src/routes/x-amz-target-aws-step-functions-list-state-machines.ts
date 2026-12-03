import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListStateMachinesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsListStateMachinesRouter = t.router({
  postXAmzTargetAWSStepFunctionsListStateMachines: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListStateMachinesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
