import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  RemoteConnectionCreationRequestSchema,
  RemoteConnectionSchema,
  RemoteConnectionsSchema,
} from '../components'

const t = initTRPC.create()

export const remotesRouter = t.router({
  getRemotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String,
          name: Schema.optionalKey(Schema.String),
          remoteURL: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoteConnectionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRemotes: t.procedure
    .input(Schema.toStandardSchemaV1(RemoteConnectionCreationRequestSchema))
    .output(Schema.toStandardSchemaV1(RemoteConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRemotesRemoteID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ remoteID: Schema.String })))
    .output(Schema.toStandardSchemaV1(RemoteConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRemotesRemoteID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ remoteID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRemotesRemoteID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          remoteID: Schema.String,
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          remoteURL: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          remoteAPIToken: Schema.optionalKey(Schema.String),
          remoteOrgID: Schema.optionalKey(Schema.String),
          allowInsecureTLS: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoteConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
