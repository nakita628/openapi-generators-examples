import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ValidateAccountNameRequestSchema, ValidateAccountNameResponseSchema } from '../components'

const t = initTRPC.create()

export const accountNameValidationRouter = t.router({
  postAccountNameValidation: t.procedure
    .input(Schema.toStandardSchemaV1(ValidateAccountNameRequestSchema))
    .output(Schema.toStandardSchemaV1(ValidateAccountNameResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
