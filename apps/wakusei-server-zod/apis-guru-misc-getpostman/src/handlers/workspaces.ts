import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      workspaces: z
        .array(
          z.object({
            id: z
              .string()
              .meta({ examples: ['4e6d34c2-cfdb-4b33-8868-12a875bebda3'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['My Workspace'] })
              .exactOptional(),
            type: z
              .string()
              .meta({ examples: ['personal'] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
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
    z.object({
      workspace: z
        .object({
          collections: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ examples: ['Straw hats'] })
                  .exactOptional(),
                uid: z
                  .string()
                  .meta({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          description: z
            .string()
            .meta({ examples: ['Some description'] })
            .exactOptional(),
          environments: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ examples: ['env'] })
                  .exactOptional(),
                uid: z
                  .string()
                  .meta({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          mocks: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          monitors: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['New Workspace'] })
            .exactOptional(),
          type: z
            .string()
            .meta({ examples: ['personal'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      workspace: z
        .object({
          id: z
            .string()
            .meta({ examples: ['cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['New Workspace'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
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
  .input(z.object({ workspace_id: z.string() }))
  .output(
    z.object({
      workspace: z
        .object({
          collections: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({ examples: ['7c31b469-bd43-4411-9283-6d397855ee0e'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ examples: ['Mock demo - collection'] })
                  .exactOptional(),
                uid: z
                  .string()
                  .meta({ examples: ['1234-7c31b469-bd43-4411-9283-6d397855ee0e'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          description: z
            .string()
            .meta({ examples: ['Demos.'] })
            .exactOptional(),
          environments: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({ examples: ['423fd955-a9c8-47cd-9ab0-09a6a575c4be'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ examples: ['Mock demo - CNX'] })
                  .exactOptional(),
                uid: z
                  .string()
                  .meta({ examples: ['1234-423fd955-a9c8-47cd-9ab0-09a6a575c4be'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          id: z
            .string()
            .meta({ examples: ['f8801e9e-03a4-4c7b-b31e-5db5cd771696'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Demo workspace'] })
            .exactOptional(),
          type: z
            .string()
            .meta({ examples: ['personal'] })
            .exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      workspace_id: z.string(),
      workspace: z
        .object({
          collections: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ examples: ['Straw hats'] })
                  .exactOptional(),
                uid: z
                  .string()
                  .meta({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          description: z
            .string()
            .meta({ examples: ['Some description'] })
            .exactOptional(),
          environments: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ examples: ['env'] })
                  .exactOptional(),
                uid: z
                  .string()
                  .meta({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          mocks: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          monitors: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['New Workspace updated'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      workspace: z
        .object({
          id: z
            .string()
            .meta({ examples: ['cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['New Workspace'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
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
  .input(z.object({ workspace_id: z.string() }))
  .output(
    z.object({
      workspace: z
        .object({
          id: z
            .string()
            .meta({ examples: ['{{workspace_id}}'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
