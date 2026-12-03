import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListPagesByEngagementResultSchema, SsmContactsArnSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListPagesByEngagementRouter = t.router({
  postXAmzTargetSSMContactsListPagesByEngagement: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        EngagementId: z.intersection(
          SsmContactsArnSchema,
          z.any().meta({ description: 'The Amazon Resource Name (ARN) of the engagement.' }),
        ),
      }),
    )
    .output(ListPagesByEngagementResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
