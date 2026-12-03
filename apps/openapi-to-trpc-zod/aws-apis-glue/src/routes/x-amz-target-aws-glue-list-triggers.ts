import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTriggersResponseSchema, NameStringSchema, TagsMapSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListTriggersRouter = t.router({
  postXAmzTargetAWSGlueListTriggers: t.procedure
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
                  ' The name of the job for which to retrieve triggers. The trigger that can start this job is returned. If there is no such trigger, all triggers are returned.',
              }),
          )
          .exactOptional(),
        Tags: z
          .intersection(
            TagsMapSchema,
            z.any().meta({ description: 'Specifies to return only these tagged resources.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTriggersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
