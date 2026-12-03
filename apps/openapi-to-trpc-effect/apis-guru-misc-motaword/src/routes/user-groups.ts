import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserGroupListSchema } from '../components'

const t = initTRPC.create()

export const userGroupsRouter = t.router({
  getUserGroups: t.procedure.output(Schema.toStandardSchemaV1(UserGroupListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
