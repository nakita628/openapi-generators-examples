import { os } from '@orpc/server'
import * as z from 'zod'
import { NewSecretSchema, SecretMetadataSchema, SecretSchema } from '../components'

export const getSecrets = os
  .route({
    method: 'GET',
    path: '/secrets',
    tags: ['secrets'],
    summary: 'List project secrets',
    description: "List the project's secrets. No response carries a secret value.",
    successDescription: "Successfully listed the project's secrets",
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(z.array(SecretSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecrets = os
  .route({
    method: 'POST',
    path: '/secrets',
    tags: ['secrets'],
    summary: 'Create a secret',
    description:
      'Create a secret by storing a runtime marker as its first version. The response carries metadata only. The value is not part of the Idempotency-Key comparison: reusing a key with a different value replays the first result.',
    successStatus: 201,
    successDescription: 'Successfully created the secret',
  })
  .input(NewSecretSchema)
  .output(SecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecretsSecretID = os
  .route({
    method: 'GET',
    path: '/secrets/{secretID}',
    tags: ['secrets'],
    summary: 'Get a secret',
    description: "Get one secret's metadata, selected by identifier or name.",
    successDescription: 'Successfully retrieved the secret',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecretsSecretID = os
  .route({
    method: 'POST',
    path: '/secrets/{secretID}',
    tags: ['secrets'],
    summary: 'Update a secret',
    description:
      "Replace the secret's stored marker by appending a new version. The response carries metadata only.",
    successDescription: 'Successfully updated the secret',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecretsSecretID = os
  .route({
    method: 'DELETE',
    path: '/secrets/{secretID}',
    tags: ['secrets'],
    summary: 'Delete a secret',
    description: 'Revoke the secret and schedule its versions for cleanup.',
    successStatus: 204,
    successDescription: 'Successfully deleted the secret',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
