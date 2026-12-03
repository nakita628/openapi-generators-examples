import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EntityReferenceSchema, PaginationSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
        query: v.optional(v.string()),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ tags: v.array(TagSchema) })]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTags: t.procedure
    .input(v.object({ tag: TagSchema }))
    .output(v.object({ tag: TagSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ tag: TagSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTagsIdEntityType: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
        id: v.string(),
        entity_type: v.picklist(['users', 'teams', 'escalation_policies']),
      }),
    )
    .output(
      v.intersect([
        PaginationSchema,
        v.partial(
          v.object({
            users: v.array(EntityReferenceSchema),
            teams: v.array(EntityReferenceSchema),
            escalation_policies: v.array(EntityReferenceSchema),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
