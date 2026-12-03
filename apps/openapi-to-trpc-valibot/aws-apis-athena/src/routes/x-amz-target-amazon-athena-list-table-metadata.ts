import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CatalogNameStringSchema,
  ExpressionStringSchema,
  ListTableMetadataOutputSchema,
  NameStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListTableMetadataRouter = t.router({
  postXAmzTargetAmazonAthenaListTableMetadata: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        CatalogName: v.intersect([
          CatalogNameStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the data catalog for which table metadata should be returned.',
            ),
          ),
        ]),
        DatabaseName: v.intersect([
          NameStringSchema,
          v.pipe(
            v.any(),
            v.description('The name of the database for which table metadata should be returned.'),
          ),
        ]),
        Expression: v.optional(
          v.intersect([
            ExpressionStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A regex filter that pattern-matches table names. If no expression is supplied, metadata for all tables are listed.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListTableMetadataOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
