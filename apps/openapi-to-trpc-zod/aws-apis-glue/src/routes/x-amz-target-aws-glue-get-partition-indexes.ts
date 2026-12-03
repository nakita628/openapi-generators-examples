import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CatalogIdStringSchema,
  GetPartitionIndexesResponseSchema,
  NameStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetPartitionIndexesRouter = t.router({
  postXAmzTargetAWSGlueGetPartitionIndexes: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        CatalogId: z
          .intersection(
            CatalogIdStringSchema,
            z.any().meta({ description: 'The catalog ID where the table resides.' }),
          )
          .exactOptional(),
        DatabaseName: z.intersection(
          NameStringSchema,
          z
            .any()
            .meta({
              description:
                'Specifies the name of a database from which you want to retrieve partition indexes.',
            }),
        ),
        TableName: z.intersection(
          NameStringSchema,
          z
            .any()
            .meta({
              description:
                'Specifies the name of a table for which you want to retrieve the partition indexes.',
            }),
        ),
      }),
    )
    .output(GetPartitionIndexesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
