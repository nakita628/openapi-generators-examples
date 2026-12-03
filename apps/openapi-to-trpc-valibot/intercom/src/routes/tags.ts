import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          id: v.string(),
          taggable_type: v.picklist(['user', 'company']),
          taggable_id: v.string(),
          user_id: v.string(),
          email: v.string(),
          company_id: v.string(),
          name: v.string(),
        }),
      ),
    )
    .output(v.union([TagListSchema, TagBasicSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTags: t.procedure
    .input(
      v.union([
        CreateOrUpdateTagRequestSchema,
        TagCompanyRequestSchema,
        UntagCompanyRequestSchema,
        TagMultipleUsersRequestSchema,
      ]),
    )
    .output(TagCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsTagId: t.procedure
    .input(v.object({ tag_id: v.string() }))
    .output(TagBasicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsTagId: t.procedure.input(v.object({ tag_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
