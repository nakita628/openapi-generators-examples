import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ApiResponseSchema,
  DecryptedSecretSchema,
  SecretSchema,
  SecretWithMetadataSchema,
} from '../components'

export const getSecrets = os
  .route({
    method: 'GET',
    path: '/secrets',
    tags: ['secrets'],
    summary: 'Retrieve all secrets',
    description: 'Returns a list of secrets',
    successDescription: 'A list of secrets with metadata',
  })
  .output(type({ secrets: type(SecretWithMetadataSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecrets = os
  .route({
    method: 'POST',
    path: '/secrets',
    tags: ['secrets'],
    summary: 'Add a new secret',
    description: 'Add a new secret',
    successStatus: 201,
    successDescription: 'A single secret with metadata',
  })
  .input(SecretSchema)
  .output(SecretWithMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecretsFindByLabels = os
  .route({
    method: 'GET',
    path: '/secrets/find_by_labels',
    tags: ['secrets'],
    summary: 'Finds secrets by labels',
    description: 'Multiple labels can be provided with comma separated strings.',
    successDescription: 'A list of secrets with metadata',
  })
  .output(type({ secrets: type(SecretWithMetadataSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecretsId = os
  .route({
    method: 'GET',
    path: '/secrets/{id}',
    tags: ['secrets'],
    summary: 'Find secret by ID',
    description: 'Returns a single secret',
    successDescription: 'A single secret with metadata',
  })
  .input(type({ id: type('string') }))
  .output(SecretWithMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSecretsId = os
  .route({
    method: 'PUT',
    path: '/secrets/{id}',
    tags: ['secrets'],
    summary: 'Update an existing secret',
    description: 'Update an existing secret by Id',
    successStatus: 202,
    successDescription: 'A single secret with metadata',
  })
  .input(type({ id: type('string') }))
  .output(SecretWithMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecretsId = os
  .route({
    method: 'DELETE',
    path: '/secrets/{id}',
    tags: ['secrets'],
    summary: 'Deletes a secret',
    description: 'delete a secret',
    successDescription: 'A successful operation',
  })
  .input(type({ id: type('string') }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecretsIdDecrypt = os
  .route({
    method: 'GET',
    path: '/secrets/{id}/decrypt',
    tags: ['secrets'],
    summary: 'Decrypt the specified secret',
    description: 'Returns the secret with the plaintext value set',
    successDescription: 'A single secret with metadata and the secret value as plaintext.',
  })
  .input(type({ id: type('string') }))
  .output(DecryptedSecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
