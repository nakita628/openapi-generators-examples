import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MembersResponseSchema } from '../components'

const t = initTRPC.create()

export const membersRouter = t.router({
  getMembers: t.procedure.output(Schema.toStandardSchemaV1(MembersResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
