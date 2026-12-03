import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'environments?': type(
        type({ 'id?': 'string', 'name?': 'string', 'owner?': 'string', 'uid?': 'string' }),
      ).array(),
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
    type({
      'environment?': type({
        'name?': 'string',
        'values?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
      }),
    }),
  )
  .output(type({ 'environment?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }) }))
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
  .input(type({ environment_uid: type('string') }))
  .output(
    type({
      'environment?': type({
        'id?': 'string',
        'name?': 'string',
        'values?': type(
          type({
            'enabled?': 'boolean',
            'hovered?': 'boolean',
            'key?': 'string',
            'type?': 'string',
            'value?': 'string',
          }),
        ).array(),
      }),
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
    type({
      environment_uid: type('string'),
      'environment?': type({
        'name?': 'string',
        'values?': type(type({ 'key?': 'string', 'value?': 'string' })).array(),
      }),
    }),
  )
  .output(type({ 'environment?': type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }) }))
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
  .input(type({ environment_uid: type('string') }))
  .output(type({ 'environment?': type({ 'id?': 'string', 'uid?': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
