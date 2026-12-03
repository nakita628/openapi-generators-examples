import { initTRPC, TRPCError } from '@trpc/server'
import { QueryBannedUsersResponseSchema } from '../components'

const t = initTRPC.create()

export const queryBannedUsersRouter = t.router({
  getQueryBannedUsers: t.procedure.output(QueryBannedUsersResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
