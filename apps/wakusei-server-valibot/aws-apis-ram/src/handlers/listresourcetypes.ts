import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListResourceTypesResponseSchema } from '../components'

export const postListresourcetypes = os
  .route({
    method: 'POST',
    path: '/listresourcetypes',
    description: 'Lists the resource types that can be shared by RAM.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      resourceRegionScope: v.optional(
        v.pipe(
          v.picklist(['ALL', 'REGIONAL', 'GLOBAL']),
          v.description(
            '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
          ),
        ),
      ),
    }),
  )
  .output(ListResourceTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
