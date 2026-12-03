import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NewSecretSchema, SecretMetadataSchema, SecretSchema } from '../components'

const t = initTRPC.create()

export const secretsRouter = t.router({
  getSecrets: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          100,
        ),
      }),
    )
    .output(v.array(SecretSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecrets: t.procedure
    .input(NewSecretSchema)
    .output(SecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretsSecretID: t.procedure
    .input(
      v.object({
        secretID: v.pipe(
          v.string(),
          v.description(
            'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          ),
        ),
      }),
    )
    .output(SecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecretsSecretID: t.procedure
    .input(
      v.object({
        secretID: v.pipe(
          v.string(),
          v.description(
            'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            "Runtime marker stored as the secret's new version. The runtime resolves it to a value at sandbox egress.",
          ),
        ),
        metadata: v.optional(SecretMetadataSchema),
      }),
    )
    .output(SecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecretsSecretID: t.procedure
    .input(
      v.object({
        secretID: v.pipe(
          v.string(),
          v.description(
            'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
