import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CatalogIdStringSchema,
  ListDataCellsFilterResponseSchema,
  NameStringSchema,
  TableWildcardSchema,
} from '../components'

export const postListDataCellsFilter = os
  .route({
    method: 'POST',
    path: '/ListDataCellsFilter',
    description: 'Lists all the data cell filters on a table.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Table?': type({
        'CatalogId?': type(CatalogIdStringSchema).and(
          type('unknown').describe(
            'The identifier for the Data Catalog. By default, it is the account ID of the caller.',
          ),
        ),
        'DatabaseName?': type(NameStringSchema).and(
          type('unknown').describe(
            'The name of the database for the table. Unique to a Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database privileges to a principal. ',
          ),
        ),
        'Name?': type(NameStringSchema).and(type('unknown').describe('The name of the table.')),
        'TableWildcard?': type(TableWildcardSchema).and(
          type('unknown').describe(
            '<p>A wildcard object representing every table under a database.</p> <p>At least one of <code>TableResource$Name</code> or <code>TableResource$TableWildcard</code> is required.</p>',
          ),
        ),
      }).describe(
        'A structure for the table object. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
      ),
    }),
  )
  .output(ListDataCellsFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
