import { os } from '@orpc/server'
import { type } from 'arktype'

export const postImportExported = os
  .route({
    method: 'POST',
    path: '/import/exported',
    tags: ['Import'],
    summary: 'Import exported data',
    description:
      'This endpoint allows you to import your exported Postman data.\nFor more information about how you can export your data, refer <a href="https://go.postman.co/me/export">Export your Postman data.</a>\n\nOn successful imports, the response will be an array with Each element contaning `id`, `name` and `uid` of entities created.\n\n**Note**: Refer to examples for different scenarios.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header.',
    successDescription:
      'Success: Import to a specific workspace with workspace ID passed as a query parameter',
  })
  .output(
    type({
      'collections?': type(type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' })).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postImportOpenapi = os
  .route({
    method: 'POST',
    path: '/import/openapi',
    tags: ['Import'],
    summary: 'Import external API specification',
    description:
      'This endpoint allows you to import external API specifications into Postman.\n\nCurrently, this endpoint only supports the <a href="https://github.com/OAI/OpenAPI-Specification/blob/master/versions/3.0.2.md">OpenAPI</a> specification, for which the `importType` will be `openapi`.\n\nOn a successful import, the response will be an array with each element contaning `id`, `name` and `uid` of entities created.\n\nSupported `type`s:\n\n- string\n- json\n- file\n\nThe `input` parameter should be defined based on the `type`.\n\n> To import a file, request body must be form-data with `type` param set to `file`.\n\n**Note**: Refer to examples for different scenarios.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header.',
    successDescription:
      'Success: Import to a specific workspace with workspace ID passed as a query parameter',
  })
  .input(
    type({
      'input?': type({
        'info?': type({
          'license?': type({ 'name?': 'string' }),
          'title?': 'string',
          'version?': 'string',
        }),
        'openapi?': 'string',
        'paths?': type({
          '/pets?': type({
            'get?': type({
              'operationId?': 'string',
              'parameters?': type(
                type({
                  'description?': 'string',
                  'in?': 'string',
                  'name?': 'string',
                  'required?': 'boolean',
                  'schema?': type({ 'format?': 'string', 'type?': 'string' }),
                }),
              ).array(),
              'responses?': type({
                'default?': type({
                  'content?': type({
                    'application/json?': type({
                      'schema?': type({
                        'properties?': type({
                          'code?': type({ 'format?': 'string', 'type?': 'string' }),
                          'message?': type({ 'type?': 'string' }),
                        }),
                        'required?': 'string[]',
                      }),
                    }),
                  }),
                  'description?': 'string',
                }),
              }),
              'summary?': 'string',
            }),
          }),
        }),
        'servers?': type(type({ 'url?': 'string' })).array(),
      }),
      'type?': 'string',
    }),
  )
  .output(
    type({
      'collections?': type(type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' })).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
