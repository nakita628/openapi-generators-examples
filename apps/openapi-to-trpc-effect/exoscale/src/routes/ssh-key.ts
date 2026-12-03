import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OperationSchema, SshKeySchema } from '../components'

const t = initTRPC.create()

export const sshKeyRouter = t.router({
  getSshKeyName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(SshKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSshKeyName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSshKey: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ssh-keys': Schema.optionalKey(Schema.Array(SshKeySchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSshKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$/),
          ).annotate({ description: 'SSH key name' }),
          'public-key': Schema.String.annotate({ description: 'Public key value' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
