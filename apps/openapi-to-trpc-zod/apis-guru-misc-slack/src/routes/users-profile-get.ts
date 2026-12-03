import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsUserProfileSchema } from '../components'

const t = initTRPC.create()

export const usersProfileGetRouter = t.router({
  getUsersProfileGet: t.procedure
    .input(
      z.object({
        token: z.string(),
        include_labels: z.boolean().exactOptional(),
        user: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .strictObject({ ok: DefsOkTrueSchema, profile: ObjsUserProfileSchema })
        .meta({ description: 'Schema for successful response from users.profile.get method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
