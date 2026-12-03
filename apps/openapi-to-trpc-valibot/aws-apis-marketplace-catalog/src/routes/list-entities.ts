import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FilterSchema,
  ListEntitiesResponseSchema,
  SortBySchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const ListEntitiesRouter = t.router({
  postListEntities: t.procedure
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
        EntityType: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The type of entities to retrieve.'),
        ),
        FilterList: v.optional(
          v.pipe(
            v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(8)),
            v.description(
              'An array of filter objects. Each filter object contains two attributes, <code>filterName</code> and <code>filterValues</code>.',
            ),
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
        OwnershipType: v.optional(v.pipe(v.picklist(['SELF', 'SHARED']), v.description(''))),
      }),
    )
    .output(ListEntitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
