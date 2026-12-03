import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ManagerLoginRequestSchema, ManagerLoginResponseSchema } from '../components'

const t = initTRPC.create()

export const managerRouter = t.router({
  postManagerLogin: t.procedure
    .input(Schema.toStandardSchemaV1(ManagerLoginRequestSchema))
    .output(Schema.toStandardSchemaV1(ManagerLoginResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
