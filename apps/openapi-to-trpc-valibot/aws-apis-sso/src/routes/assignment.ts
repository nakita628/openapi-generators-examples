import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAccountRolesResponseSchema, ListAccountsResponseSchema } from '../components'

const t = initTRPC.create()

export const assignmentRouter = t.router({
  getAssignmentRolesXAmzSsoBearerTokenAccountId: t.procedure
    .input(
      v.object({
        next_token: v.optional(v.string()),
        max_result: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        account_id: v.string(),
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListAccountRolesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssignmentAccountsXAmzSsoBearerToken: t.procedure
    .input(
      v.partial(
        v.object({
          next_token: v.string(),
          max_result: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          maxResults: v.string(),
          nextToken: v.string(),
        }),
      ),
    )
    .output(ListAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
