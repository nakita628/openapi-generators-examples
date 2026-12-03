import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetTriggersResponseSchema, NameStringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetTriggersRouter = t.router({
  postXAmzTargetAWSGlueGetTriggers: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          DependentJobName: v.intersect([
            NameStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of the job to retrieve triggers for. The trigger that can start this job is returned, and if there is no such trigger, all triggers are returned.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(GetTriggersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
