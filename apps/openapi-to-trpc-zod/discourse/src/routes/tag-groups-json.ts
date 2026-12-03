import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const tagGroupsJsonRouter = t.router({
  getTagGroupsJson: t.procedure
    .output(
      z.strictObject({
        tag_groups: z.array(
          z.strictObject({
            id: z.int(),
            name: z.string(),
            tags: z.array(z.strictObject({ id: z.int(), name: z.string(), slug: z.string() })),
            parent_tag: z.array(
              z.strictObject({ id: z.int(), name: z.string(), slug: z.string() }),
            ),
            one_per_topic: z.boolean(),
            permissions: z.record(z.string(), z.int()),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagGroupsJson: t.procedure
    .input(z.strictObject({ name: z.string() }))
    .output(
      z.strictObject({
        tag_group: z.object({
          id: z.int(),
          name: z.string(),
          tags: z.array(z.object({ id: z.int(), name: z.string(), slug: z.string() })),
          parent_tag: z.array(z.object({ id: z.int(), name: z.string(), slug: z.string() })),
          one_per_topic: z.boolean(),
          permissions: z.object({}),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
