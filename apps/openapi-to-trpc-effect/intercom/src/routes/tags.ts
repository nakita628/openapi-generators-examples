import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateOrUpdateTagRequestSchema,
  TagBasicSchema,
  TagCompanyRequestSchema,
  TagCreateResponseSchema,
  TagListSchema,
  TagMultipleUsersRequestSchema,
  UntagCompanyRequestSchema,
} from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          taggable_type: Schema.optionalKey(Schema.Literals(['user', 'company'])),
          taggable_id: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          company_id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([TagListSchema, TagBasicSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          CreateOrUpdateTagRequestSchema,
          TagCompanyRequestSchema,
          UntagCompanyRequestSchema,
          TagMultipleUsersRequestSchema,
        ]),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsTagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tag_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TagBasicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsTagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tag_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
