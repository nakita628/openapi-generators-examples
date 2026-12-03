import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsTeamProfileFieldSchema } from '../components'

const t = initTRPC.create()

export const teamProfileGetRouter = t.router({
  getTeamProfileGet: t.procedure
    .input(z.object({ token: z.string(), visibility: z.string().exactOptional() }))
    .output(
      z
        .strictObject({
          ok: DefsOkTrueSchema,
          profile: z.strictObject({
            fields: z
              .array(ObjsTeamProfileFieldSchema)
              .refine((val) => new Set(val).size === val.length),
          }),
        })
        .meta({ description: 'Schema for successful response from team.profile.get method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
