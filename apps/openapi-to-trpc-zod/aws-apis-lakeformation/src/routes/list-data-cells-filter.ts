import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CatalogIdStringSchema,
  ListDataCellsFilterResponseSchema,
  NameStringSchema,
  TableWildcardSchema,
} from '../components'

const t = initTRPC.create()

export const ListDataCellsFilterRouter = t.router({
  postListDataCellsFilter: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Table: z
          .object({
            CatalogId: z
              .intersection(
                CatalogIdStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
                  }),
              )
              .exactOptional(),
            DatabaseName: z
              .intersection(
                NameStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the database for the table. Unique to a Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database privileges to a principal. ',
                  }),
              )
              .exactOptional(),
            Name: z
              .intersection(
                NameStringSchema,
                z.any().meta({ description: 'The name of the table.' }),
              )
              .exactOptional(),
            TableWildcard: z
              .intersection(
                TableWildcardSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A wildcard object representing every table under a database.</p> <p>At least one of <code>TableResource$Name</code> or <code>TableResource$TableWildcard</code> is required.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A structure for the table object. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
          })
          .exactOptional(),
      }),
    )
    .output(ListDataCellsFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
