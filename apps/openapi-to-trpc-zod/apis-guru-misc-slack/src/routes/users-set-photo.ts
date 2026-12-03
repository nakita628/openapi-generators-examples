import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const usersSetPhotoRouter = t.router({
  postUsersSetPhoto: t.procedure
    .output(
      z
        .strictObject({
          ok: DefsOkTrueSchema,
          profile: z.strictObject({
            avatar_hash: z.string().regex(/^[0-9a-f]{12}$/),
            image_1024: z.url(),
            image_192: z.url(),
            image_24: z.url(),
            image_32: z.url(),
            image_48: z.url(),
            image_512: z.url(),
            image_72: z.url(),
            image_original: z.url(),
          }),
        })
        .meta({ description: 'Schema for successful response from users.setPhoto method' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
