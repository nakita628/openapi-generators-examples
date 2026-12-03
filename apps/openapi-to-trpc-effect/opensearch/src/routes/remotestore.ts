import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommonDurationSchema,
  CommonStringOrStringArraySchema,
  RemoteStoreCommonRemoteStoreRestoreInfoSchema,
} from '../components'

const t = initTRPC.create()

export const remotestoreRouter = t.router({
  postRemotestoreRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_manager_timeout: Schema.optionalKey(CommonDurationSchema),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Should this request wait until the operation has completed before returning.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          indices: Schema.Array(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accepted: Schema.optionalKey(Schema.Boolean),
          remote_store: Schema.optionalKey(RemoteStoreCommonRemoteStoreRestoreInfoSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
