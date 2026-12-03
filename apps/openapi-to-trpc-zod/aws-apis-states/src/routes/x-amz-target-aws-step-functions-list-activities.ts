import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListActivitiesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsListActivitiesRouter = t.router({
  postXAmzTargetAWSStepFunctionsListActivities: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListActivitiesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
