import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsTeamProfileFieldSchema } from '../components'

const t = initTRPC.create()

export const teamProfileGetRouter = t.router({
  getTeamProfileGet: t.procedure
    .input(v.object({ token: v.string(), visibility: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.strictObject({
          ok: DefsOkTrueSchema,
          profile: v.strictObject({
            fields: v.pipe(
              v.array(ObjsTeamProfileFieldSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
          }),
        }),
        v.description('Schema for successful response from team.profile.get method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
