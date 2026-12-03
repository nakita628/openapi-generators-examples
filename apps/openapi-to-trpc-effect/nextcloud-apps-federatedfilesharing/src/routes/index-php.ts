import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const indexPhpRouter = t.router({
  postIndexPhpAppsFederatedfilesharingCreateFederatedShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shareWith: Schema.String.annotate({ description: 'Username to share with' }),
          token: Schema.String.annotate({ description: 'Token of the share' }),
          password: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Password of the share',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ remoteUrl: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
