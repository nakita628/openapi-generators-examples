import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApplicationSecretSchema } from '../components'

const t = initTRPC.create()

export const SecretRouter = t.router({
  getSecretSecretId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ SecretId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApplicationSecretSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecretSecretId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ SecretId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApplicationSecretSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecretSecretId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ SecretId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
