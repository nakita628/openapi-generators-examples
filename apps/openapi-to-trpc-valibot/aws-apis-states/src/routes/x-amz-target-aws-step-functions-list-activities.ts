import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListActivitiesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsListActivitiesRouter = t.router({
  postXAmzTargetAWSStepFunctionsListActivities: t.procedure
    .input(v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })))
    .output(ListActivitiesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
