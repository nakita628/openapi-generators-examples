import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ objectTypeId: z.string().meta({ examples: [null] }) }))
    .output(CollectionResponsePublicCrmObjectTagNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjectTags202609ObjectTypeId: t.procedure
    .input(
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        color: z
          .string()
          .meta({
            description: 'The color associated with the CRM object tag. It is a string value.',
            examples: [null],
          }),
        description: z
          .string()
          .meta({
            description: 'A string providing additional information about the CRM object tag.',
            examples: [null],
          })
          .exactOptional(),
        displayOrder: z
          .int32()
          .meta({
            description: 'An integer indicating the order in which the tag should be displayed.',
            examples: [null],
          }),
        filterBranch: z
          .xor([
            PublicOrFilterBranchSchema,
            PublicAndFilterBranchSchema,
            PublicNotAllFilterBranchSchema,
            PublicNotAnyFilterBranchSchema,
            PublicRestrictedFilterBranchSchema,
            PublicUnifiedEventsFilterBranchSchema,
            PublicAssociationFilterBranchSchema,
          ])
          .meta({
            description:
              'Defines the filter criteria for the CRM object tag. It can be one of several filter branch types.',
            examples: [null],
          }),
        filterPipelineIds: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings representing the IDs of the pipelines to which the tag applies.',
            examples: [null],
          }),
        name: z
          .string()
          .meta({
            description: 'The name of the CRM object tag. It is a string value.',
            examples: [null],
          }),
      }),
    )
    .output(PublicCrmObjectTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjectTags202609ObjectTypeIdTagId: t.procedure
    .input(
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        tagId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .output(PublicCrmObjectTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmObjectTags202609ObjectTypeIdTagId: t.procedure
    .input(
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        tagId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        color: z
          .string()
          .meta({
            description: 'A string specifying the color associated with the CRM object tag.',
            examples: [null],
          }),
        description: z
          .string()
          .meta({
            description: 'A string providing a description of the CRM object tag.',
            examples: [null],
          })
          .exactOptional(),
        filterBranch: z
          .xor([
            PublicOrFilterBranchSchema,
            PublicAndFilterBranchSchema,
            PublicNotAllFilterBranchSchema,
            PublicNotAnyFilterBranchSchema,
            PublicRestrictedFilterBranchSchema,
            PublicUnifiedEventsFilterBranchSchema,
            PublicAssociationFilterBranchSchema,
          ])
          .meta({
            description:
              'An object that defines the filter branch for the CRM object tag. It can be one of several filter branch types, such as PublicOrFilterBranch or PublicAndFilterBranch.',
            examples: [null],
          }),
        filterPipelineIds: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of strings representing the IDs of the pipelines to which the CRM object tag is applicable.',
            examples: [null],
          }),
        name: z
          .string()
          .meta({
            description: 'A string representing the name of the CRM object tag.',
            examples: [null],
          }),
      }),
    )
    .output(PublicCrmObjectTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjectTags202609ObjectTypeIdTagId: t.procedure
    .input(
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        tagId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmObjectTags202609ObjectTypeIdTagId: t.procedure
    .input(
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        tagId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        color: z
          .object({})
          .meta({
            description: 'An object representing the new color for the CRM object tag.',
            examples: [null],
          }),
        description: z
          .object({})
          .meta({
            description: 'An object representing the new description for the CRM object tag.',
            examples: [null],
          }),
        filterBranch: z
          .object({})
          .meta({
            description: 'An object representing the new filter branch for the CRM object tag.',
            examples: [null],
          }),
        filterPipelineIds: z
          .object({})
          .meta({
            description:
              'An object representing the new set of pipeline IDs associated with the CRM object tag.',
            examples: [null],
          }),
        name: z
          .object({})
          .meta({
            description: 'An object representing the new name for the CRM object tag.',
            examples: [null],
          }),
      }),
    )
    .output(PublicCrmObjectTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
