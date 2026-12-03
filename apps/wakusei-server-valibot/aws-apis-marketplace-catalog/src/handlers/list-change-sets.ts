import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Catalog: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description(
          'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
        ),
      ),
      FilterList: v.optional(
        v.pipe(
          v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(8)),
          v.description('An array of filter objects.'),
        ),
      ),
      Sort: v.optional(
        v.pipe(
          v.partial(
            v.object({
              SortBy: v.intersect([
                SortBySchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>For <code>ListEntities</code>, supported attributes include <code>LastModifiedDate</code> (default), <code>Visibility</code>, <code>EntityId</code>, and <code>Name</code>.</p> <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code> and <code>EndTime</code>.</p>',
                  ),
                ),
              ]),
              SortOrder: v.intersect([
                SortOrderSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'An object that contains two attributes, <code>SortBy</code> and <code>SortOrder</code>.',
          ),
        ),
      ),
    }),
  )
  .output(ListChangeSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
