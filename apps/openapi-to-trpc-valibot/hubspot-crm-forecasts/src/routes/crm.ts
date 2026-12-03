import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema,
  CollectionResponseWithTotalSimplePublicObjectSchema,
  FilterGroupSchema,
  SimplePublicObjectWithAssociationsSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmObjects202609ObjectType: t.procedure
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
        associations: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        properties: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        propertiesWithHistory: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeSearch: t.procedure
    .input(
      v.object({
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.pipe(
          v.string(),
          v.description(
            'A string used as a paging cursor token to retrieve results after a specific point.',
          ),
          v.metadata({ examples: [null] }),
        ),
        filterGroups: v.pipe(
          v.array(FilterGroupSchema),
          v.description(
            'An array of filter groups to apply to the search. Each filter group contains multiple filters that define the search criteria.',
          ),
          v.metadata({ examples: [null] }),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer specifying the maximum number of results to return.'),
          v.metadata({ examples: [null] }),
        ),
        properties: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings specifying which properties of the objects should be returned in the search results.',
          ),
          v.metadata({ examples: [null] }),
        ),
        query: v.optional(
          v.pipe(
            v.string(),
            v.description('A string representing the search query to be applied.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        sorts: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description('An array of strings indicating the sorting order of the search results.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(CollectionResponseWithTotalSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjects202609ObjectTypeObjectId: t.procedure
    .input(
      v.object({
        objectId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectType: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
        associations: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        idProperty: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        properties: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        propertiesWithHistory: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(SimplePublicObjectWithAssociationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
