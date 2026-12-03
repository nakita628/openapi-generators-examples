import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IndexIdSchema, ListDataSourcesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListDataSourcesRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListDataSources: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        IndexId: v.intersect([
          IndexIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the index used with one or more data source connectors.',
            ),
          ),
        ]),
      }),
    )
    .output(ListDataSourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
