import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaginatedPipelineVariablesSchema, PipelineVariableSchema } from '../components'

export const getTeamsUsernamePipelinesConfigVariables = os
  .route({
    method: 'GET',
    path: '/teams/{username}/pipelines_config/variables',
    tags: ['Pipelines'],
    summary: 'List variables for an account',
    description:
      'Find account level variables.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
    deprecated: true,
    successDescription: 'The found account level variables.',
  })
  .input(type({ username: type('string') }))
  .output(PaginatedPipelineVariablesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsUsernamePipelinesConfigVariables = os
  .route({
    method: 'POST',
    path: '/teams/{username}/pipelines_config/variables',
    tags: ['Pipelines'],
    summary: 'Create a variable for a user',
    description:
      'Create an account level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
    deprecated: true,
    successStatus: 201,
    successDescription: 'The created variable.',
  })
  .input(type({ username: type('string') }))
  .output(PipelineVariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsUsernamePipelinesConfigVariablesVariableUuid = os
  .route({
    method: 'GET',
    path: '/teams/{username}/pipelines_config/variables/{variable_uuid}',
    tags: ['Pipelines'],
    summary: 'Get a variable for a team',
    description:
      'Retrieve a team level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
    deprecated: true,
    successDescription: 'The variable.',
  })
  .input(type({ username: type('string'), variable_uuid: type('string') }))
  .output(PipelineVariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamsUsernamePipelinesConfigVariablesVariableUuid = os
  .route({
    method: 'PUT',
    path: '/teams/{username}/pipelines_config/variables/{variable_uuid}',
    tags: ['Pipelines'],
    summary: 'Update a variable for a team',
    description:
      'Update a team level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
    deprecated: true,
    successDescription: 'The variable was updated.',
  })
  .input(type({ username: type('string'), variable_uuid: type('string') }))
  .output(PipelineVariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsUsernamePipelinesConfigVariablesVariableUuid = os
  .route({
    method: 'DELETE',
    path: '/teams/{username}/pipelines_config/variables/{variable_uuid}',
    tags: ['Pipelines'],
    summary: 'Delete a variable for a team',
    description:
      'Delete a team level variable.\nThis endpoint has been deprecated, and you should use the new workspaces endpoint. For more information, see [the announcement](https://developer.atlassian.com/cloud/bitbucket/bitbucket-api-teams-deprecation/).',
    deprecated: true,
    successStatus: 204,
    successDescription: 'The variable was deleted',
  })
  .input(type({ username: type('string'), variable_uuid: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
