import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetDataLakeSettingsResponseSchema } from '../components'

export const postGetDataLakeSettings = os
  .route({
    method: 'POST',
    path: '/GetDataLakeSettings',
    description:
      'Retrieves the list of the data lake administrators of a Lake Formation-managed data lake. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
    }),
  )
  .output(GetDataLakeSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
