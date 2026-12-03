import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ExtendedTagSchema,
  HideTagFlagSchema,
  IsCustomGalaxySchema,
  IsExportableSchema,
  IsGalaxySchema,
  IsInheritedSchema,
  OrganisationIdSchema,
  TagColourSchema,
  TagIdSchema,
  TagListSchema,
  TagNameSchema,
  TagNoIdSchema,
  TagNumericalValueSchema,
  TagSchema,
  UserIdSchema,
} from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ Tag: Schema.optionalKey(TagListSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsViewTagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema })))
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsAdd: t.procedure
    .input(Schema.toStandardSchemaV1(TagNoIdSchema))
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsDeleteTagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Tag deleted.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Tag deleted.'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['https://misppriv.circl.lu/tags/delete/1'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsEditTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tagId: TagIdSchema,
          name: Schema.optionalKey(TagNameSchema),
          colour: Schema.optionalKey(TagColourSchema),
          exportable: Schema.optionalKey(IsExportableSchema),
          org_id: Schema.optionalKey(OrganisationIdSchema),
          user_id: Schema.optionalKey(UserIdSchema),
          hide_tag: Schema.optionalKey(HideTagFlagSchema),
          numerical_value: Schema.optionalKey(TagNumericalValueSchema),
          is_galaxy: Schema.optionalKey(IsGalaxySchema),
          is_custom_galaxy: Schema.optionalKey(IsCustomGalaxySchema),
          inherited: Schema.optionalKey(IsInheritedSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ Tag: Schema.optionalKey(TagSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsSearchTagSearchTerm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tagSearchTerm: Schema.String.annotate({ jsonSchemaExamples: ['%tlp%'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExtendedTagSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
