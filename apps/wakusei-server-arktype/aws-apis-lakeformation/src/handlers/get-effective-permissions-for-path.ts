import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      ResourceArn: type('string').describe(
        'The Amazon Resource Name (ARN) of the resource for which you want to get permissions.',
      ),
    }),
  )
  .output(GetEffectivePermissionsForPathResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
