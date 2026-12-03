import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisableUserSchema } from '../components'

const t = initTRPC.create()

export const disableUserRouter = t.router({
  postDisableUser: t.procedure.input(Schema.toStandardSchemaV1(DisableUserSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
