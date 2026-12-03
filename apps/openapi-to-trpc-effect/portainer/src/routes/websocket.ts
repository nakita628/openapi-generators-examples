import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const websocketRouter = t.router({
  getWebsocketAttach: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpointId: Schema.Number.check(Schema.isInt()),
          nodeName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebsocketExec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpointId: Schema.Number.check(Schema.isInt()),
          nodeName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebsocketKubernetesShell: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.Number.check(Schema.isInt()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebsocketPod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpointId: Schema.Number.check(Schema.isInt()),
          namespace: Schema.String,
          podName: Schema.String,
          containerName: Schema.String,
          command: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
