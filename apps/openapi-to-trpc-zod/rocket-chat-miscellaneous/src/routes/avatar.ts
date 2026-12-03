import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const avatarRouter = t.router({
  getAvatarContactContactId: t.procedure
    .input(
      z.object({
        contactId: z.string(),
        rc_uid: z.string().exactOptional(),
        rc_token: z.string().exactOptional(),
        format: z
          .string()
          .meta({ examples: ['png'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
