import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserValidationSchema } from '../components'

const t = initTRPC.create()

export const validateRouter = t.router({
  getValidateNameName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserValidationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValidateUuidUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserValidationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
