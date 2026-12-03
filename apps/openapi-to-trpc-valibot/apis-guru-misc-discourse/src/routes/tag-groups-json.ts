import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const tagGroupsJsonRouter = t.router({
  getTagGroupsJson: t.procedure
    .output(
      v.partial(
        v.object({
          tag_groups: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                name: v.string(),
                one_per_topic: v.boolean(),
                parent_tag_name: v.array(v.any()),
                permissions: v.partial(v.object({ staff: v.pipe(v.number(), v.integer()) })),
                tag_names: v.array(v.any()),
              }),
            ),
          ),
        }),
      ),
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
          one_per_topic: v.boolean(),
          parent_tag_name: v.array(v.any()),
          permissions: v.object({}),
          tag_names: v.array(v.any()),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
