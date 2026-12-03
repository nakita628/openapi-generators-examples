import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnableUserSchema } from '../components'

const t = initTRPC.create()

export const enableUserRouter = t.router({
  postEnableUser: t.procedure.input(Schema.toStandardSchemaV1(EnableUserSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
