import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CatalogIdStringSchema,
  ColumnNamesSchema,
  ColumnWildcardSchema,
  CreateDataCellsFilterResponseSchema,
  NameStringSchema,
  RowFilterSchema,
  VersionStringSchema,
} from '../components'

export const postCreateDataCellsFilter = os
  .route({
    method: 'POST',
    path: '/CreateDataCellsFilter',
    description:
      'Creates a data cell filter to allow one to grant access to certain columns on certain rows.',
    successDescription: 'Success',
  })
  .input(
    type({
      TableData: type({
        'TableCatalogId?': type(CatalogIdStringSchema).and(
          type('unknown').describe('The ID of the catalog to which the table belongs.'),
        ),
        'DatabaseName?': type(NameStringSchema).and(
          type('unknown').describe('A database in the Glue Data Catalog.'),
        ),
        'TableName?': type(NameStringSchema).and(
          type('unknown').describe('A table in the database.'),
        ),
        'Name?': type(NameStringSchema).and(
          type('unknown').describe('The name given by the user to the data filter cell.'),
        ),
        'RowFilter?': type(RowFilterSchema).and(type('unknown').describe('A PartiQL predicate.')),
        'ColumnNames?': type(ColumnNamesSchema).and(
          type('unknown').describe('A list of column names.'),
        ),
        'ColumnWildcard?': type(ColumnWildcardSchema).and(
          type('unknown').describe(
            '<p>A wildcard with exclusions.</p> <p>You must specify either a <code>ColumnNames</code> list or the <code>ColumnWildCard</code>. </p>',
          ),
        ),
        'VersionId?': type(VersionStringSchema).and(
          type('unknown').describe('The ID of the data cells filter version.'),
        ),
      }).describe('A structure that describes certain columns on certain rows.'),
    }),
  )
  .output(CreateDataCellsFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
