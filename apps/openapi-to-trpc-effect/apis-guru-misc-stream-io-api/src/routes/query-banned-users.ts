import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { QueryBannedUsersResponseSchema } from '../components'

const t = initTRPC.create()

export const queryBannedUsersRouter = t.router({
  getQueryBannedUsers: t.procedure
    .output(Schema.toStandardSchemaV1(QueryBannedUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
