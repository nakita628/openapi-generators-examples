import { os } from '@orpc/server'
import * as z from 'zod'
import { LFTagSchema, SearchTablesByLFTagsResponseSchema } from '../components'

export const postSearchTablesByLFTags = os
  .route({
    method: 'POST',
    path: '/SearchTablesByLFTags',
    description:
      'This operation allows a search on <code>TABLE</code> resources by <code>LFTag</code>s. This will be used by admins who want to grant user permissions on certain LF-tags. Before making a grant, the admin can use <code>SearchTablesByLFTags</code> to find all resources where the given <code>LFTag</code>s are valid to verify whether the returned resources can be shared.',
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
      Expression: z
        .array(LFTagSchema)
        .meta({
          description:
            'A list of conditions (<code>LFTag</code> structures) to search for in table resources.',
        }),
    }),
  )
  .output(SearchTablesByLFTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
