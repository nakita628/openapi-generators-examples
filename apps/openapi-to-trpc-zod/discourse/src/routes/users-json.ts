import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const usersJsonRouter = t.router({
  postUsersJson: t.procedure
    .input(
      z.strictObject({
        name: z.string(),
        email: z.string(),
        password: z.string(),
        username: z.string(),
        active: z
          .boolean()
          .meta({
            description:
              'This param requires an admin api key in the request\nheader or it will be ignored',
          })
          .exactOptional(),
        approved: z.boolean().exactOptional(),
        user_fields: z.looseObject({ '1': z.boolean().exactOptional() }).exactOptional(),
        external_ids: z.object({}).exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        success: z.boolean(),
        active: z.boolean(),
        message: z.string(),
        user_id: z.int().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
