import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, ListMetricAttributionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListMetricAttributionsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListMetricAttributions: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        datasetGroupArn: z
          .intersection(
            ArnSchema,
            z
              .any()
              .meta({
                description: "The metric attributions' dataset group Amazon Resource Name (ARN).",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListMetricAttributionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
