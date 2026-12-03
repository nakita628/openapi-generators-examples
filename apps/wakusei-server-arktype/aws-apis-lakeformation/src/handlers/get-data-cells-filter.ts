import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetDataCellsFilterResponseSchema } from '../components'

export const postGetDataCellsFilter = os
  .route({
    method: 'POST',
    path: '/GetDataCellsFilter',
    description: 'Returns a data cells filter.',
    successDescription: 'Success',
  })
  .input(
    type({
      TableCatalogId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID of the catalog to which the table belongs.'),
      DatabaseName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A database in the Glue Data Catalog.'),
      TableName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A table in the database.'),
      Name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name given by the user to the data filter cell.'),
    }),
  )
  .output(GetDataCellsFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
