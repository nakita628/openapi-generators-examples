import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsUserSchema } from '../components'

const t = initTRPC.create()

export const usersInfoRouter = t.router({
  getUsersInfo: t.procedure
    .input(
      z.object({
        token: z.string(),
        include_locale: z.boolean().exactOptional(),
        user: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .looseObject({ ok: DefsOkTrueSchema, user: ObjsUserSchema })
        .meta({ description: 'Schema for successful response from users.info method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
