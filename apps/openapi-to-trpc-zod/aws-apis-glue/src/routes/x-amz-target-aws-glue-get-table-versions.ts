import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CatalogIdStringSchema,
  GetTableVersionsResponseSchema,
  NameStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetTableVersionsRouter = t.router({
  postXAmzTargetAWSGlueGetTableVersions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CatalogId: z
          .intersection(
            CatalogIdStringSchema,
            z
              .any()
              .meta({
                description:
                  'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
              }),
          )
          .exactOptional(),
        DatabaseName: z.intersection(
          NameStringSchema,
          z
            .any()
            .meta({
              description:
                'The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
            }),
        ),
        TableName: z.intersection(
          NameStringSchema,
          z
            .any()
            .meta({
              description:
                'The name of the table. For Hive compatibility, this name is entirely lowercase.',
            }),
        ),
      }),
    )
    .output(GetTableVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
