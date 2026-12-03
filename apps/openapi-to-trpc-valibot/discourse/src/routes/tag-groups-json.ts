import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const tagGroupsJsonRouter = t.router({
  getTagGroupsJson: t.procedure
    .output(
      v.strictObject({
        tag_groups: v.array(
          v.strictObject({
            id: v.pipe(v.number(), v.integer()),
            name: v.string(),
            tags: v.array(
              v.strictObject({
                id: v.pipe(v.number(), v.integer()),
                name: v.string(),
                slug: v.string(),
              }),
            ),
            parent_tag: v.array(
              v.strictObject({
                id: v.pipe(v.number(), v.integer()),
                name: v.string(),
                slug: v.string(),
              }),
            ),
            one_per_topic: v.boolean(),
            permissions: v.record(v.string(), v.pipe(v.number(), v.integer())),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagGroupsJson: t.procedure
    .input(v.strictObject({ name: v.string() }))
    .output(
      v.strictObject({
        tag_group: v.object({
          id: v.pipe(v.number(), v.integer()),
          name: v.string(),
          tags: v.array(
            v.object({ id: v.pipe(v.number(), v.integer()), name: v.string(), slug: v.string() }),
          ),
          parent_tag: v.array(
            v.object({ id: v.pipe(v.number(), v.integer()), name: v.string(), slug: v.string() }),
          ),
          one_per_topic: v.boolean(),
          permissions: v.object({}),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
