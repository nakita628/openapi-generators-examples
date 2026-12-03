import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CollectionResponsePublicCrmObjectTagNoPagingSchema,
  PublicAndFilterBranchSchema,
  PublicAssociationFilterBranchSchema,
  PublicCrmObjectTagSchema,
  PublicNotAllFilterBranchSchema,
  PublicNotAnyFilterBranchSchema,
  PublicOrFilterBranchSchema,
  PublicRestrictedFilterBranchSchema,
  PublicUnifiedEventsFilterBranchSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmObjectTags202609ObjectTypeId: t.procedure
    .input(v.object({ objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(CollectionResponsePublicCrmObjectTagNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjectTags202609ObjectTypeId: t.procedure
    .input(
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        color: v.pipe(
          v.string(),
          v.description('The color associated with the CRM object tag. It is a string value.'),
          v.metadata({ examples: [null] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A string providing additional information about the CRM object tag.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        displayOrder: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer indicating the order in which the tag should be displayed.'),
          v.metadata({ examples: [null] }),
        ),
        filterBranch: v.pipe(
          v.union([
            PublicOrFilterBranchSchema,
            PublicAndFilterBranchSchema,
            PublicNotAllFilterBranchSchema,
            PublicNotAnyFilterBranchSchema,
            PublicRestrictedFilterBranchSchema,
            PublicUnifiedEventsFilterBranchSchema,
            PublicAssociationFilterBranchSchema,
          ]),
          v.description(
            'Defines the filter criteria for the CRM object tag. It can be one of several filter branch types.',
          ),
          v.metadata({ examples: [null] }),
        ),
        filterPipelineIds: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings representing the IDs of the pipelines to which the tag applies.',
          ),
          v.metadata({ examples: [null] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the CRM object tag. It is a string value.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicCrmObjectTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjectTags202609ObjectTypeIdTagId: t.procedure
    .input(
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        tagId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicCrmObjectTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmObjectTags202609ObjectTypeIdTagId: t.procedure
    .input(
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        tagId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        color: v.pipe(
          v.string(),
          v.description('A string specifying the color associated with the CRM object tag.'),
          v.metadata({ examples: [null] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A string providing a description of the CRM object tag.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        filterBranch: v.pipe(
          v.union([
            PublicOrFilterBranchSchema,
            PublicAndFilterBranchSchema,
            PublicNotAllFilterBranchSchema,
            PublicNotAnyFilterBranchSchema,
            PublicRestrictedFilterBranchSchema,
            PublicUnifiedEventsFilterBranchSchema,
            PublicAssociationFilterBranchSchema,
          ]),
          v.description(
            'An object that defines the filter branch for the CRM object tag. It can be one of several filter branch types, such as PublicOrFilterBranch or PublicAndFilterBranch.',
          ),
          v.metadata({ examples: [null] }),
        ),
        filterPipelineIds: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings representing the IDs of the pipelines to which the CRM object tag is applicable.',
          ),
          v.metadata({ examples: [null] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('A string representing the name of the CRM object tag.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicCrmObjectTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjectTags202609ObjectTypeIdTagId: t.procedure
    .input(
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        tagId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmObjectTags202609ObjectTypeIdTagId: t.procedure
    .input(
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        tagId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        color: v.pipe(
          v.partial(v.object({})),
          v.description('An object representing the new color for the CRM object tag.'),
          v.metadata({ examples: [null] }),
        ),
        description: v.pipe(
          v.partial(v.object({})),
          v.description('An object representing the new description for the CRM object tag.'),
          v.metadata({ examples: [null] }),
        ),
        filterBranch: v.pipe(
          v.partial(v.object({})),
          v.description('An object representing the new filter branch for the CRM object tag.'),
          v.metadata({ examples: [null] }),
        ),
        filterPipelineIds: v.pipe(
          v.partial(v.object({})),
          v.description(
            'An object representing the new set of pipeline IDs associated with the CRM object tag.',
          ),
          v.metadata({ examples: [null] }),
        ),
        name: v.pipe(
          v.partial(v.object({})),
          v.description('An object representing the new name for the CRM object tag.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicCrmObjectTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
