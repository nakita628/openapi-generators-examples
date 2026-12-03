import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const tagGroupsRouter = t.router({
  getTagGroupsIdJson: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        tag_group: z
          .object({
            id: z.int().exactOptional(),
            name: z.string().exactOptional(),
            tag_names: z.array(z.any()).exactOptional(),
            parent_tag_name: z.array(z.any()).exactOptional(),
            one_per_topic: z.boolean().exactOptional(),
            permissions: z.object({ everyone: z.int().exactOptional() }).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTagGroupsIdJson: t.procedure
    .input(z.object({ id: z.string(), name: z.string().exactOptional() }))
    .output(
      z.object({
        success: z.string().exactOptional(),
        tag_group: z
          .object({
            id: z.int().exactOptional(),
            name: z.string().exactOptional(),
            tag_names: z.array(z.any()).exactOptional(),
            parent_tag_name: z.array(z.any()).exactOptional(),
            one_per_topic: z.boolean().exactOptional(),
            permissions: z.object({ everyone: z.int().exactOptional() }).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
