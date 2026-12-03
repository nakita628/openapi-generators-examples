import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        CatalogId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      }),
    ),
  )
  .output(GetDataLakeSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
