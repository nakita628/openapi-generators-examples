import { os } from '@orpc/server'
import * as z from 'zod'

export const getEnvironments = os
  .route({
    method: 'GET',
    path: '/environments',
    tags: ['Environments'],
    summary: 'All Environments',
    description:
      'The `/environments` endpoint returns a list of all [environments](https://www.getpostman.com/docs/environments) that belong to you..\n\nThe response contains an array of environments\' information containing the `name`, `id`, `owner` and `uid` of each environment.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Valid Response',
  })
  .output(
    z.object({
      environments: z
        .array(
          z.object({
            id: z
              .string()
              .meta({ examples: ['357668d2-84f1-2264-438b-113095359f80'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Postman Cloud API'] })
              .exactOptional(),
            owner: z
              .string()
              .meta({ examples: ['631643'] })
              .exactOptional(),
            uid: z
              .string()
              .meta({ examples: ['631643-357668d2-84f1-2264-438b-113095359f80'] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnvironments = os
  .route({
    method: 'POST',
    path: '/environments',
    tags: ['Environments'],
    summary: 'Create Environment',
    description:
      'A sample body is added to the request that conforms to the following JSON schema:\n\n```json\n{\n  "type": "object",\n  "properties": {\n    "environment": {\n      "type": "object",\n      "properties": {\n        "name": {\n              "type": "string",\n              "maxLength": 254,\n              "minLength": 1\n            },\n        "values": {\n          "type": "array",\n          "maxItems": 100,\n          "additionalItems": false,\n          "items": {\n              "type": "object",\n              "properties": {\n                "key": {\n                  "type": "string",\n                  "maxLength": 254\n                  "minLength": 1\n                },\n                "value": { "type": "string" },\n                "enabled": { "type": "boolean" }\n              },\n              "required": ["key", "value"]\n            }\n        }\n      },\n      "required": ["name"]\n    }\n  },\n  "required": ["environment"]\n}\n```\n\nOn successful creation of the environment, the API returns the environment name and `id`.\n\nYou can also specify the context of a workspace to create an environment in directly by passing the `workspace` as a query param.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      environment: z
        .object({
          name: z
            .string()
            .meta({ examples: ['Sample Environment Name (required)'] })
            .exactOptional(),
          values: z
            .array(
              z.object({
                key: z
                  .string()
                  .meta({ examples: ['variable_name_1'] })
                  .exactOptional(),
                value: z
                  .string()
                  .meta({ examples: ['The value of the variable'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      environment: z
        .object({
          id: z
            .string()
            .meta({ examples: ['f158266e-306b-4702-a2b9-e4ede7878b7a'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Sample Environment Name (required)'] })
            .exactOptional(),
          uid: z
            .string()
            .meta({ examples: ['5665-f158266e-306b-4702-a2b9-e4ede7878b7a'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnvironmentsEnvironmentUid = os
  .route({
    method: 'GET',
    path: '/environments/{environment_uid}',
    tags: ['Environments'],
    summary: 'Single Environment',
    description:
      'Access the contents of an environment that is accessible to you using its unique id (`uid`).\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Valid Response',
  })
  .input(z.object({ environment_uid: z.string() }))
  .output(
    z.object({
      environment: z
        .object({
          id: z
            .string()
            .meta({ examples: ['84a119b6-f4b1-9120-5f11-a73b17818d70'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Postman Cloud API.template'] })
            .exactOptional(),
          values: z
            .array(
              z.object({
                enabled: z
                  .boolean()
                  .meta({ examples: [true] })
                  .exactOptional(),
                hovered: z
                  .boolean()
                  .meta({ examples: [false] })
                  .exactOptional(),
                key: z
                  .string()
                  .meta({ examples: ['postman_api_key'] })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({ examples: ['text'] })
                  .exactOptional(),
                value: z
                  .string()
                  .meta({ examples: [''] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEnvironmentsEnvironmentUid = os
  .route({
    method: 'PUT',
    path: '/environments/{environment_uid}',
    tags: ['Environments'],
    summary: 'Update Environment',
    description:
      'This endpoint replaces an existing environment.\n\nA sample body is added to the request that conforms to the following JSON schema:\n\n```json\n{\n\t"type": "object",\n\t"properties": {\n\t\t"environment": {\n\t\t\t"type": "object",\n\t\t\t"properties": {\n\t\t\t\t"name": {\n\t\t\t\t\t"type": "string",\n\t\t\t\t\t"maxLength": 254,\n\t\t\t\t\t"minLength": 1\n\t\t\t\t},\n\t\t\t\t"values": {\n\t\t\t\t\t"type": "array",\n\t\t\t\t\t"maxItems": 100,\n\t\t\t\t\t"additionalItems": false,\n\t\t\t\t\t"items": {\n\t\t\t\t\t\t"type": "object",\n\t\t\t\t\t\t"properties": {\n\t\t\t\t\t\t\t"key": {\n\t\t\t\t\t\t\t\t"type": "string",\n\t\t\t\t\t\t\t\t"maxLength": 254,\n\t\t\t\t\t\t\t\t"minLength": 1\n\t\t\t\t\t\t\t},\n\t\t\t\t\t\t\t"value": {\n\t\t\t\t\t\t\t\t"type": "string",\n\t\t\t\t\t\t\t\t"maxLength": 254,\n\t\t\t\t\t\t\t\t"minLength": 1\n\t\t\t\t\t\t\t},\n\t\t\t\t\t\t\t"type": {\n\t\t\t\t\t\t\t\t"type": "string"\n\t\t\t\t\t\t\t},\n\t\t\t\t\t\t\t"enabled": {\n\t\t\t\t\t\t\t\t"type": "boolean"\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t},\n\t\t\t\t\t\t"required": [\n\t\t\t\t\t\t\t"key",\n\t\t\t\t\t\t\t"value"\n\t\t\t\t\t\t]\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t},\n\t"required": [\n\t\t"environment"\n\t]\n}\n```\n\nOn successful updation of the environment, the API returns the environment name and `id`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      environment_uid: z.string(),
      environment: z
        .object({
          name: z
            .string()
            .meta({ examples: ['New Name'] })
            .exactOptional(),
          values: z
            .array(
              z.object({
                key: z
                  .string()
                  .meta({ examples: ['name'] })
                  .exactOptional(),
                value: z
                  .string()
                  .meta({ examples: ['Bruce Wayne'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      environment: z
        .object({
          id: z
            .string()
            .meta({ examples: ['357668d2-84f1-2264-438b-113095359f80'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['New Name'] })
            .exactOptional(),
          uid: z
            .string()
            .meta({ examples: ['631643-357668d2-84f1-2264-438b-113095359f80'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnvironmentsEnvironmentUid = os
  .route({
    method: 'DELETE',
    path: '/environments/{environment_uid}',
    tags: ['Environments'],
    summary: 'Delete Environment',
    description:
      'This endpoint allows you to delete a single environment based on an environment\'s unique `uid`.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Environment Deleted',
  })
  .input(z.object({ environment_uid: z.string() }))
  .output(
    z.object({
      environment: z
        .object({
          id: z
            .string()
            .meta({ examples: ['4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce'] })
            .exactOptional(),
          uid: z
            .string()
            .meta({ examples: ['5852-4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
