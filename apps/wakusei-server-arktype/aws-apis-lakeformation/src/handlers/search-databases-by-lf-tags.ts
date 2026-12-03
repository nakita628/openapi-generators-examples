import { os } from '@orpc/server'
import { type } from 'arktype'
import { LFTagSchema, SearchDatabasesByLFTagsResponseSchema } from '../components'

export const postSearchDatabasesByLFTags = os
  .route({
    method: 'POST',
    path: '/SearchDatabasesByLFTags',
    description:
      'This operation allows a search on <code>DATABASE</code> resources by <code>TagCondition</code>. This operation is used by admins who want to grant user permissions on certain <code>TagConditions</code>. Before making a grant, the admin can use <code>SearchDatabasesByTags</code> to find all resources where the given <code>TagConditions</code> are valid to verify whether the returned resources can be shared.',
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
          'A list of conditions (<code>LFTag</code> structures) to search for in database resources.',
        ),
    }),
  )
  .output(SearchDatabasesByLFTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
