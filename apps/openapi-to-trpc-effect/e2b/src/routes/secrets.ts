import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { NewSecretSchema, SecretMetadataSchema, SecretSchema } from '../components'

const t = initTRPC.create()

export const secretsRouter = t.router({
  getSecrets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SecretSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecrets: t.procedure
    .input(Schema.toStandardSchemaV1(NewSecretSchema))
    .output(Schema.toStandardSchemaV1(SecretSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretsSecretID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          secretID: Schema.String.annotate({
            description:
              'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecretSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecretsSecretID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          secretID: Schema.String.annotate({
            description:
              'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          }),
          value: Schema.String.annotate({
            description:
              "Runtime marker stored as the secret's new version. The runtime resolves it to a value at sandbox egress.",
          }),
          metadata: Schema.optionalKey(SecretMetadataSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecretSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecretsSecretID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          secretID: Schema.String.annotate({
            description:
              'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
