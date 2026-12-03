import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IndexIdSchema, ListDataSourcesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListDataSourcesRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListDataSources: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        IndexId: z.intersection(
          IndexIdSchema,
          z
            .any()
            .meta({
              description:
                'The identifier of the index used with one or more data source connectors.',
            }),
        ),
      }),
    )
    .output(ListDataSourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
