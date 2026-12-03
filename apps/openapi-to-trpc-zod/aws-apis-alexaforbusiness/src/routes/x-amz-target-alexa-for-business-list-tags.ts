import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, ListTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListTagsRouter = t.router({
  postXAmzTargetAlexaForBusinessListTags: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Arn: z.intersection(
          ArnSchema,
          z
            .any()
            .meta({ description: 'The ARN of the specified resource for which to list tags.' }),
        ),
      }),
    )
    .output(ListTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
