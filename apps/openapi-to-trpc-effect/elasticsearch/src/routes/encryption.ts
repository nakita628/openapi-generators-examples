import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { TypesAcknowledgedResponseBaseSchema, TypesDurationSchema } from '../components'

const t = initTRPC.create()

export const encryptionRouter = t.router({
  postEncryptionReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept_data_loss: Schema.Boolean,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
