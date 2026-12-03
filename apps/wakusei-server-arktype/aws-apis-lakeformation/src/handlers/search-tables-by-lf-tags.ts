import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      Expression: type(LFTagSchema)
        .array()
        .describe(
          'A list of conditions (<code>LFTag</code> structures) to search for in table resources.',
        ),
    }),
  )
  .output(SearchTablesByLFTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
