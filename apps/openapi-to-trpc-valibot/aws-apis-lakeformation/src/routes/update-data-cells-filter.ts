import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CatalogIdStringSchema,
  ColumnNamesSchema,
  ColumnWildcardSchema,
  NameStringSchema,
  RowFilterSchema,
  UpdateDataCellsFilterResponseSchema,
  VersionStringSchema,
} from '../components'

const t = initTRPC.create()

export const UpdateDataCellsFilterRouter = t.router({
  postUpdateDataCellsFilter: t.procedure
    .input(
      v.object({
        TableData: v.pipe(
          v.partial(
            v.object({
              TableCatalogId: v.intersect([
                CatalogIdStringSchema,
                v.pipe(v.any(), v.description('The ID of the catalog to which the table belongs.')),
              ]),
              DatabaseName: v.intersect([
                NameStringSchema,
                v.pipe(v.any(), v.description('A database in the Glue Data Catalog.')),
              ]),
              TableName: v.intersect([
                NameStringSchema,
                v.pipe(v.any(), v.description('A table in the database.')),
              ]),
              Name: v.intersect([
                NameStringSchema,
                v.pipe(
                  v.any(),
                  v.description('The name given by the user to the data filter cell.'),
                ),
              ]),
              RowFilter: v.intersect([
                RowFilterSchema,
                v.pipe(v.any(), v.description('A PartiQL predicate.')),
              ]),
              ColumnNames: v.intersect([
                ColumnNamesSchema,
                v.pipe(v.any(), v.description('A list of column names.')),
              ]),
              ColumnWildcard: v.intersect([
                ColumnWildcardSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A wildcard with exclusions.</p> <p>You must specify either a <code>ColumnNames</code> list or the <code>ColumnWildCard</code>. </p>',
                  ),
                ),
              ]),
              VersionId: v.intersect([
                VersionStringSchema,
                v.pipe(v.any(), v.description('The ID of the data cells filter version.')),
              ]),
            }),
          ),
          v.description('A structure that describes certain columns on certain rows.'),
        ),
      }),
    )
    .output(UpdateDataCellsFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
