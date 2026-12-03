import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      nextToken: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(v.array(SecretSchema))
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
    v.object({
      secretID: v.pipe(
        v.string(),
        v.description(
          'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
