import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { NativeServiceNameSchema } from '../components'

const t = initTRPC.create()

export const nativeTriggersRouter = t.router({
  postNativeTriggersServiceNameWWorkspaceIdWebhookInternalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_name: NativeServiceNameSchema,
          workspace_id: Schema.String,
          internal_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          body: Schema.Unknown,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
