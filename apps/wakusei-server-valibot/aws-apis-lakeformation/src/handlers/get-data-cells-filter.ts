import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetDataCellsFilterResponseSchema } from '../components'

export const postGetDataCellsFilter = os
  .route({
    method: 'POST',
    path: '/GetDataCellsFilter',
    description: 'Returns a data cells filter.',
    successDescription: 'Success',
  })
  .input(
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
  )
  .output(GetDataCellsFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
