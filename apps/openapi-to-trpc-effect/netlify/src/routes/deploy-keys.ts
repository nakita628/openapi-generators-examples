import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeployKeySchema } from '../components'

const t = initTRPC.create()

export const deployKeysRouter = t.router({
  getDeployKeys: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DeployKeySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeployKeys: t.procedure.output(Schema.toStandardSchemaV1(DeployKeySchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDeployKeysKeyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeployKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeployKeysKeyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
