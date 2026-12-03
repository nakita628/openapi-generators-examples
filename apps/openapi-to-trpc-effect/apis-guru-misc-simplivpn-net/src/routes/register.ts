import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterSchema } from '../components'

const t = initTRPC.create()

export const registerRouter = t.router({
  postRegister: t.procedure.input(Schema.toStandardSchemaV1(RegisterSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
