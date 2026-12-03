import { os } from '@orpc/server'
import * as v from 'valibot'
import { CreatedTeamAPIKeySchema, NewTeamAPIKeySchema, TeamAPIKeySchema } from '../components'

export const getApiKeys = os
  .route({
    method: 'GET',
    path: '/api-keys',
    tags: ['api-keys'],
    summary: 'List team API keys',
    description: 'List all team API keys',
    successDescription: 'Successfully returned all team API keys',
  })
  .output(v.array(TeamAPIKeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeys = os
  .route({
    method: 'POST',
    path: '/api-keys',
    tags: ['api-keys'],
    summary: 'Create team API key',
    description: 'Create a new team API key',
    successStatus: 201,
    successDescription: 'Team API key created successfully',
  })
  .input(NewTeamAPIKeySchema)
  .output(CreatedTeamAPIKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiKeysApiKeyID = os
  .route({
    method: 'DELETE',
    path: '/api-keys/{apiKeyID}',
    tags: ['api-keys'],
    summary: 'Delete team API key',
    description: 'Delete a team API key',
    successStatus: 204,
    successDescription: 'Team API key deleted successfully',
  })
  .input(v.object({ apiKeyID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiKeysApiKeyID = os
  .route({
    method: 'PATCH',
    path: '/api-keys/{apiKeyID}',
    tags: ['api-keys'],
    summary: 'Update team API key',
    description: 'Update a team API key',
    successDescription: 'Team API key updated successfully',
  })
  .input(
    v.object({
      apiKeyID: v.string(),
      name: v.pipe(v.string(), v.description('New name for the API key')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
