import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CatalogName: z.intersection(
          CatalogNameStringSchema,
          z
            .any()
            .meta({
              description:
                'The name of the data catalog for which table metadata should be returned.',
            }),
        ),
        DatabaseName: z.intersection(
          NameStringSchema,
          z
            .any()
            .meta({
              description: 'The name of the database for which table metadata should be returned.',
            }),
        ),
        Expression: z
          .intersection(
            ExpressionStringSchema,
            z
              .any()
              .meta({
                description:
                  'A regex filter that pattern-matches table names. If no expression is supplied, metadata for all tables are listed.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTableMetadataOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
