import { os } from '@orpc/server'
import * as z from 'zod'
import { GetDataCellsFilterResponseSchema } from '../components'

export const postGetDataCellsFilter = os
  .route({
    method: 'POST',
    path: '/GetDataCellsFilter',
    description: 'Returns a data cells filter.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TableCatalogId: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The ID of the catalog to which the table belongs.' }),
      DatabaseName: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'A database in the Glue Data Catalog.' }),
      TableName: z.string().min(1).max(255).meta({ description: 'A table in the database.' }),
      Name: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The name given by the user to the data filter cell.' }),
    }),
  )
  .output(GetDataCellsFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
