import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  FilterSchema,
  ListChangeSetsResponseSchema,
  SortBySchema,
  SortOrderSchema,
} from '../components'

export const postListChangeSets = os
  .route({
    method: 'POST',
    path: '/ListChangeSets',
    description:
      '<p>Returns the list of change sets owned by the account being used to make the call. You can filter this list by providing any combination of <code>entityId</code>, <code>ChangeSetName</code>, and status. If you provide more than one filter, the API operation applies a logical AND between the filters.</p> <p>You can describe a change during the 60-day request history retention period for API calls.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Catalog: type('string')
        .and(/^[a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The catalog related to the request. Fixed value: <code>AWSMarketplace</code> '),
      'FilterList?': type(type(FilterSchema).array())
        .and(type('1 <= unknown[] <= 8'))
        .describe('An array of filter objects.'),
      'Sort?': type({
        'SortBy?': type(SortBySchema).and(
          type('unknown').describe(
            '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
          ),
        ),
      }).describe(
        'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
      ),
    }),
  )
  .output(ListChangeSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
