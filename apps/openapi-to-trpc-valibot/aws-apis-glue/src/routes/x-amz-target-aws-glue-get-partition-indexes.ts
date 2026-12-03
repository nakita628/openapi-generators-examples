import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CatalogIdStringSchema,
  GetPartitionIndexesResponseSchema,
  NameStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetPartitionIndexesRouter = t.router({
  postXAmzTargetAWSGlueGetPartitionIndexes: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        CatalogId: v.optional(
          v.intersect([
            CatalogIdStringSchema,
            v.pipe(v.any(), v.description('The catalog ID where the table resides.')),
          ]),
        ),
        DatabaseName: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the name of a database from which you want to retrieve partition indexes.',
            ),
          ),
        ]),
        TableName: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the name of a table for which you want to retrieve the partition indexes.',
            ),
          ),
        ]),
      }),
    )
    .output(GetPartitionIndexesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
