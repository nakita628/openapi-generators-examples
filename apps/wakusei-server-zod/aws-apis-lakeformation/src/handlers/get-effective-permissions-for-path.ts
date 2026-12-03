import { os } from '@orpc/server'
import * as z from 'zod'
import { GetEffectivePermissionsForPathResponseSchema } from '../components'

export const postGetEffectivePermissionsForPath = os
  .route({
    method: 'POST',
    path: '/GetEffectivePermissionsForPath',
    description:
      'Returns the Lake Formation permissions for a specified table or database resource located at a path in Amazon S3. <code>GetEffectivePermissionsForPath</code> will not return databases and tables if the catalog is encrypted.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CatalogId: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        })
        .exactOptional(),
      ResourceArn: z
        .string()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource for which you want to get permissions.',
        }),
    }),
  )
  .output(GetEffectivePermissionsForPathResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
