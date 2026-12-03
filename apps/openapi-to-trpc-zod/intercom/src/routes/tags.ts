import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: z.string().exactOptional(),
        taggable_type: z.enum(['user', 'company']).exactOptional(),
        taggable_id: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        email: z.string().exactOptional(),
        company_id: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(z.union([TagListSchema, TagBasicSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTags: t.procedure
    .input(
      z.union([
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
    .input(z.object({ tag_id: z.string() }))
    .output(TagBasicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsTagId: t.procedure.input(z.object({ tag_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
