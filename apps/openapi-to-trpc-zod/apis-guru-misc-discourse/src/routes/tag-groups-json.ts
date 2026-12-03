import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const tagGroupsJsonRouter = t.router({
  getTagGroupsJson: t.procedure
    .output(
      z.object({
        tag_groups: z
          .array(
            z.object({
              id: z.int().exactOptional(),
              name: z.string().exactOptional(),
              one_per_topic: z.boolean().exactOptional(),
              parent_tag_name: z.array(z.any()).exactOptional(),
              permissions: z.object({ staff: z.int().exactOptional() }).exactOptional(),
              tag_names: z.array(z.any()).exactOptional(),
            }),
          )
          .exactOptional(),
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
          one_per_topic: z.boolean(),
          parent_tag_name: z.array(z.any()),
          permissions: z.object({}),
          tag_names: z.array(z.any()),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
