import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const tagGroupsRouter = t.router({
  getTagGroupsIdJson: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          tag_group: v.partial(
            v.object({
              id: v.pipe(v.number(), v.integer()),
              name: v.string(),
              one_per_topic: v.boolean(),
              parent_tag_name: v.array(v.any()),
              permissions: v.partial(v.object({ everyone: v.pipe(v.number(), v.integer()) })),
              tag_names: v.array(v.any()),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTagGroupsIdJson: t.procedure
    .input(v.object({ id: v.string(), name: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          success: v.string(),
          tag_group: v.partial(
            v.object({
              id: v.pipe(v.number(), v.integer()),
              name: v.string(),
              one_per_topic: v.boolean(),
              parent_tag_name: v.array(v.any()),
              permissions: v.partial(v.object({ everyone: v.pipe(v.number(), v.integer()) })),
              tag_names: v.array(v.any()),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
