import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetTriggersResponseSchema, NameStringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetTriggersRouter = t.router({
  postXAmzTargetAWSGlueGetTriggers: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DependentJobName: z
          .intersection(
            NameStringSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the job to retrieve triggers for. The trigger that can start this job is returned, and if there is no such trigger, all triggers are returned.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetTriggersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
