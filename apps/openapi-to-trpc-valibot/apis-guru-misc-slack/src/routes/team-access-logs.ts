import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, DefsUserIdSchema, ObjsPagingSchema } from '../components'

const t = initTRPC.create()

export const teamAccessLogsRouter = t.router({
  getTeamAccessLogs: t.procedure
    .input(
      v.object({
        token: v.string(),
        before: v.optional(v.string()),
        count: v.optional(v.string()),
        page: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          logins: v.pipe(
            v.array(
              v.strictObject({
                count: v.pipe(v.number(), v.integer()),
                country: v.nullable(v.string()),
                date_first: v.pipe(v.number(), v.integer()),
                date_last: v.pipe(v.number(), v.integer()),
                ip: v.nullable(v.string()),
                isp: v.nullable(v.string()),
                region: v.nullable(v.string()),
                user_agent: v.string(),
                user_id: DefsUserIdSchema,
                username: v.string(),
              }),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
          ok: DefsOkTrueSchema,
          paging: ObjsPagingSchema,
        }),
        v.description('Schema for successful response from team.accessLogs method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
