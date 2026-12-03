import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTriggersResponseSchema, NameStringSchema, TagsMapSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListTriggersRouter = t.router({
  postXAmzTargetAWSGlueListTriggers: t.procedure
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
                ' The name of the job for which to retrieve triggers. The trigger that can start this job is returned. If there is no such trigger, all triggers are returned.',
              ),
            ),
          ]),
          Tags: v.intersect([
            TagsMapSchema,
            v.pipe(v.any(), v.description('Specifies to return only these tagged resources.')),
          ]),
        }),
      ),
    )
    .output(ListTriggersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
