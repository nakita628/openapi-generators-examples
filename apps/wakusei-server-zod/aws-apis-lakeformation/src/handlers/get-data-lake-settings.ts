import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      CatalogId: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        })
        .exactOptional(),
    }),
  )
  .output(GetDataLakeSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
