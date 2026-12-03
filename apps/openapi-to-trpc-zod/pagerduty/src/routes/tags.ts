import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EntityReferenceSchema, PaginationSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ tags: z.array(TagSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTags: t.procedure
    .input(z.object({ tag: TagSchema }))
    .output(z.object({ tag: TagSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ tag: TagSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTagsIdEntityType: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        id: z.string(),
        entity_type: z.enum(['users', 'teams', 'escalation_policies']),
      }),
    )
    .output(
      z.intersection(
        PaginationSchema,
        z.object({
          users: z.array(EntityReferenceSchema).exactOptional(),
          teams: z.array(EntityReferenceSchema).exactOptional(),
          escalation_policies: z.array(EntityReferenceSchema).exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
