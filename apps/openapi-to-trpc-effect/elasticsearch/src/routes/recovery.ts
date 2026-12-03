import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { IndicesRecoveryRecoveryStatusSchema, TypesExpandWildcardsSchema } from '../components'

const t = initTRPC.create()

export const recoveryRouter = t.router({
  getRecovery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          detailed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Record(Schema.String, IndicesRecoveryRecoveryStatusSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
