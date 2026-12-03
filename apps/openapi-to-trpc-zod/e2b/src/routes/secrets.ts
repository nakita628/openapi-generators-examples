import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NewSecretSchema, SecretMetadataSchema, SecretSchema } from '../components'

const t = initTRPC.create()

export const secretsRouter = t.router({
  getSecrets: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        limit: z.int32().min(1).max(100).default(100).exactOptional(),
      }),
    )
    .output(z.array(SecretSchema))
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
      z.object({
        secretID: z
          .string()
          .meta({
            description:
              'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          }),
      }),
    )
    .output(SecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecretsSecretID: t.procedure
    .input(
      z.object({
        secretID: z
          .string()
          .meta({
            description:
              'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          }),
        value: z
          .string()
          .meta({
            description:
              "Runtime marker stored as the secret's new version. The runtime resolves it to a value at sandbox egress.",
          }),
        metadata: SecretMetadataSchema.exactOptional(),
      }),
    )
    .output(SecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecretsSecretID: t.procedure
    .input(
      z.object({
        secretID: z
          .string()
          .meta({
            description:
              'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
