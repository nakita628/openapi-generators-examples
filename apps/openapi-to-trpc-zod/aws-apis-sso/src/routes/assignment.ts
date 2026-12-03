import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAccountRolesResponseSchema, ListAccountsResponseSchema } from '../components'

const t = initTRPC.create()

export const assignmentRouter = t.router({
  getAssignmentRolesXAmzSsoBearerTokenAccountId: t.procedure
    .input(
      z.object({
        next_token: z.string().exactOptional(),
        max_result: z.int().min(1).max(100).exactOptional(),
        account_id: z.string(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListAccountRolesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssignmentAccountsXAmzSsoBearerToken: t.procedure
    .input(
      z.object({
        next_token: z.string().exactOptional(),
        max_result: z.int().min(1).max(100).exactOptional(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
