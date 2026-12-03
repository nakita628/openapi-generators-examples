import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        associations: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        propertiesWithHistory: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseSimplePublicObjectWithAssociationsForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjects202609ObjectTypeSearch: t.procedure
    .input(
      z.object({
        objectType: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({
            description:
              'A string used as a paging cursor token to retrieve results after a specific point.',
            examples: [null],
          }),
        filterGroups: z
          .array(FilterGroupSchema)
          .meta({
            description:
              'An array of filter groups to apply to the search. Each filter group contains multiple filters that define the search criteria.',
            examples: [null],
          }),
        limit: z
          .int32()
          .meta({
            description: 'An integer specifying the maximum number of results to return.',
            examples: [null],
          }),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings specifying which properties of the objects should be returned in the search results.',
            examples: [null],
          }),
        query: z
          .string()
          .meta({
            description: 'A string representing the search query to be applied.',
            examples: [null],
          })
          .exactOptional(),
        sorts: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description: 'An array of strings indicating the sorting order of the search results.',
            examples: [null],
          }),
      }),
    )
    .output(CollectionResponseWithTotalSimplePublicObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjects202609ObjectTypeObjectId: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        associations: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        idProperty: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        propertiesWithHistory: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(SimplePublicObjectWithAssociationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
