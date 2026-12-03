import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CatalogNameStringSchema, ListDatabasesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListDatabasesRouter = t.router({
  postXAmzTargetAmazonAthenaListDatabases: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        CatalogName: v.intersect([
          CatalogNameStringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the data catalog that contains the databases to return.'),
          ),
        ]),
      }),
    )
    .output(ListDatabasesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
