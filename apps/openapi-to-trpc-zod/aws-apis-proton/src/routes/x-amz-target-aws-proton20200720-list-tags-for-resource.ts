import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, ListTagsForResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListTagsForResourceRouter = t.router({
  postXAmzTargetAwsProton20200720ListTagsForResource: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceArn: z.intersection(
          ArnSchema,
          z
            .any()
            .meta({
              description: 'The Amazon Resource Name (ARN) of the resource for the listed tags.',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
