import { os } from '@orpc/server'
import { type } from 'arktype'

export const getWorkspaces = os
  .route({
    method: 'GET',
    path: '/workspaces',
    tags: ['Workspaces'],
    summary: 'All workspaces',
    description:
      'The `/workspaces` endpoint returns a list of all [workspaces](https://www.getpostman.com/docs/v6/postman/workspaces/intro_to_workspaces) that is accessible by you. The list includes your own workspaces and the workspaces that you have access to.\n\nThe response contains an array of collection information containing the `name`, `id`, and `type` of each workspace.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Valid Response',
  })
  .output(
    type({
      'workspaces?': type(type({ 'id?': 'string', 'name?': 'string', 'type?': 'string' })).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspaces = os
  .route({
    method: 'POST',
    path: '/workspaces',
    tags: ['Workspaces'],
    summary: 'Create Workspace',
    description:
      'This endpoint allows you to create a workspace and populate it with entities like `collections`, `environments`, `mocks` and `monitors` using their `uid`.\n\nOn successful creation of the workspace, the response returns the workspcae `name` and `id`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'workspace?': type({
        'collections?': type(
          type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
        ).array(),
        'description?': 'string',
        'environments?': type(
          type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
        ).array(),
        'mocks?': type(type({ 'id?': 'string' })).array(),
        'monitors?': type(type({ 'id?': 'string' })).array(),
        'name?': 'string',
        'type?': 'string',
      }),
    }),
  )
  .output(type({ 'workspace?': type({ 'id?': 'string', 'name?': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceId = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace_id}',
    tags: ['Workspaces'],
    summary: 'Single workspace',
    description:
      'Access the contents of a workspace that is accessible to you using its id (`id`). Includes the collections, environments, mocks and monitors of that workspace.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Valid Response',
  })
  .input(type({ workspace_id: type('string') }))
  .output(
    type({
      'workspace?': type({
        'collections?': type(
          type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
        ).array(),
        'description?': 'string',
        'environments?': type(
          type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
        ).array(),
        'id?': 'string',
        'name?': 'string',
        'type?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWorkspacesWorkspaceId = os
  .route({
    method: 'PUT',
    path: '/workspaces/{workspace_id}',
    tags: ['Workspaces'],
    summary: 'Update Workspace',
    description:
      'This endpoint allows you to update a workspace and update it\'s association to entities like `collections`, `environments`, `mocks` and `monitors` using their `uid`.\n\nOn successful updation of the workspace, the response returns the workspcae `name` and `id`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.\n\n**Note** : The endpoint expects you to send the desired state of the workspace in terms of the associated entities so be careful when trying to update these entities.\n\nFor eg. if your workspace has collections A and B, and in the update call, you send C\'s uid in the collections array, then A and B would be removed from the workspace and C would be added.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      workspace_id: type('string'),
      'workspace?': type({
        'collections?': type(
          type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
        ).array(),
        'description?': 'string',
        'environments?': type(
          type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
        ).array(),
        'mocks?': type(type({ 'id?': 'string' })).array(),
        'monitors?': type(type({ 'id?': 'string' })).array(),
        'name?': 'string',
      }),
    }),
  )
  .output(type({ 'workspace?': type({ 'id?': 'string', 'name?': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkspacesWorkspaceId = os
  .route({
    method: 'DELETE',
    path: '/workspaces/{workspace_id}',
    tags: ['Workspaces'],
    summary: 'Delete Workspace',
    description:
      'This endpoint allows you to delete an existing workspace.\n\nOn successful deletion of the workspace, the response returns the `id`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Successful Response',
  })
  .input(type({ workspace_id: type('string') }))
  .output(type({ 'workspace?': type({ 'id?': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
