import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteDataCellsFilterResponseSchema } from '../components'

export const postDeleteDataCellsFilter = os
  .route({
    method: 'POST',
    path: '/DeleteDataCellsFilter',
    description: 'Deletes a data cell filter.',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        TableCatalogId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The ID of the catalog to which the table belongs.'),
        ),
        DatabaseName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('A database in the Glue Data Catalog.'),
        ),
        TableName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('A table in the database.'),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name given by the user to the data filter cell.'),
        ),
      }),
    ),
  )
  .output(DeleteDataCellsFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
