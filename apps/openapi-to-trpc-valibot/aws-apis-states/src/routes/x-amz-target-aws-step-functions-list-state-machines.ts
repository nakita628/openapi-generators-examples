import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListStateMachinesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsListStateMachinesRouter = t.router({
  postXAmzTargetAWSStepFunctionsListStateMachines: t.procedure
    .input(v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })))
    .output(ListStateMachinesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
