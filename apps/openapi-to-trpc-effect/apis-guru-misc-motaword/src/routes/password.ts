import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OperationStatusSchema, PasswordUpdateContentSchema } from '../components'

const t = initTRPC.create()

export const passwordRouter = t.router({
  postPassword: t.procedure
    .input(Schema.toStandardSchemaV1(PasswordUpdateContentSchema))
    .output(Schema.toStandardSchemaV1(OperationStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
