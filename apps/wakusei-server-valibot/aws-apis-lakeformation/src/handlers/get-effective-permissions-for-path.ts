import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CatalogId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ),
      ResourceArn: v.pipe(
        v.string(),
        v.description(
          'The Amazon Resource Name (ARN) of the resource for which you want to get permissions.',
        ),
      ),
    }),
  )
  .output(GetEffectivePermissionsForPathResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
