import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CatalogNameStringSchema, ListDatabasesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListDatabasesRouter = t.router({
  postXAmzTargetAmazonAthenaListDatabases: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CatalogName: z.intersection(
          CatalogNameStringSchema,
          z
            .any()
            .meta({
              description: 'The name of the data catalog that contains the databases to return.',
            }),
        ),
      }),
    )
    .output(ListDatabasesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
