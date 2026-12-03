import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  FilterSchema,
  ListEntitiesResponseSchema,
  SortBySchema,
  SortOrderSchema,
} from '../components'

export const postListEntities = os
  .route({
    method: 'POST',
    path: '/ListEntities',
    description: 'Provides the list of entities of a given type.',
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
      EntityType: type('string')
        .and(/^[a-zA-Z]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The type of entities to retrieve.'),
      'FilterList?': type(type(FilterSchema).array())
        .and(type('1 <= unknown[] <= 8'))
        .describe(
          'An array of filter objects. Each filter object contains two attributes, <code>filterName</code> and <code>filterValues</code>.',
        ),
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
      'OwnershipType?': type("'SELF' | 'SHARED'").describe(''),
    }),
  )
  .output(ListEntitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
