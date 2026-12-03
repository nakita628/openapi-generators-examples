import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Table: v.pipe(
            v.partial(
              v.object({
                CatalogId: v.intersect([
                  CatalogIdStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
                    ),
                  ),
                ]),
                DatabaseName: v.intersect([
                  NameStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the database for the table. Unique to a Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database privileges to a principal. ',
                    ),
                  ),
                ]),
                Name: v.intersect([
                  NameStringSchema,
                  v.pipe(v.any(), v.description('The name of the table.')),
                ]),
                TableWildcard: v.intersect([
                  TableWildcardSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>A wildcard object representing every table under a database.</p> <p>At least one of <code>TableResource$Name</code> or <code>TableResource$TableWildcard</code> is required.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'A structure for the table object. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
            ),
          ),
        }),
      ),
    )
    .output(ListDataCellsFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
