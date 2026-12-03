import { os } from '@orpc/server'
import * as z from 'zod'

export const getSchemaResponses = os
  .route({
    method: 'GET',
    path: '/schema_responses/',
    tags: ['Schema Responses'],
    summary: 'List all Schema Responses',
    description:
      'This retrieves a paginated list of all active Schema Responses that are public.\n#### Returns\nReturns a JSON object containing `data` and `links` keys. The `data` key contains an array of 10 Schema Responses. Each resource in the array is a separate Registration Schemas object. The `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSchemaResponses = os
  .route({
    method: 'POST',
    path: '/schema_responses/',
    tags: ['Schema Responses'],
    summary: 'Create a new Schema Response',
    description:
      'This endpoint creates a new Schema Response with an `in_progress` state. A new response can only be created if the current schema response is in an `approved` state.\n#### Returns\nReturns a JSON object with a `data` key containing an updated representation of the requested Schema Response, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    successStatus: 201,
  })
  .input(
    z
      .object({
        attributes: z
          .object({
            date_created: z
              .int()
              .meta({ description: 'The date the Schema Response was created', readOnly: false })
              .exactOptional(),
            date_modified: z
              .int()
              .meta({
                description: 'The date the Schema Response was most recently changed.',
                readOnly: false,
              })
              .exactOptional(),
            date_submitted: z
              .int()
              .meta({
                description: 'The date the Schema Response was submitted for approval.',
                readOnly: false,
              })
              .exactOptional(),
            is_original_response: z
              .boolean()
              .meta({
                description:
                  'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
                readOnly: false,
              })
              .exactOptional(),
            is_pending_current_user_approval: z
              .boolean()
              .meta({
                description:
                  'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
                readOnly: false,
              })
              .exactOptional(),
            reviews_state: z
              .enum(['initial', 'in_progress', 'approved', 'pending_moderation'])
              .meta({
                description:
                  'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
                readOnly: false,
              })
              .exactOptional(),
            revision_justification: z
              .string()
              .meta({
                description:
                  'A user provided string representing the reason a new Schema Response was needed.',
                readOnly: false,
              })
              .exactOptional(),
            revision_responses: z
              .object({})
              .meta({
                description:
                  'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
              })
              .exactOptional(),
            updated_response_keys: z
              .array(z.any())
              .meta({
                description:
                  'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
                readOnly: true,
              })
              .exactOptional(),
          })
          .meta({ description: 'The properties of the Schema Response.', readOnly: false }),
        id: z
          .string()
          .meta({ description: 'The unique identifier of the Schema Response.', readOnly: true })
          .exactOptional(),
        links: z
          .object({
            self: z
              .url()
              .meta({
                description: 'A link to the detail page for a Schema Response.',
                readOnly: false,
              })
              .exactOptional(),
          })
          .meta({
            description: 'URLs to alternative representations of the Schema Response entity.',
            readOnly: false,
          })
          .exactOptional(),
        relationships: z
          .object({
            actions: z
              .url()
              .meta({
                description:
                  'A link to the Registration Schema Actions endpoint for this Schema Response.',
                readOnly: false,
              })
              .exactOptional(),
            initiated_by: z
              .url()
              .meta({
                description:
                  'A link to the User who initiated the creation of the Schema Response.',
                readOnly: false,
              })
              .exactOptional(),
            registration: z
              .url()
              .meta({
                description: 'A link to the Registration for this Schema Response.',
                readOnly: false,
              })
              .exactOptional(),
            registration_schema: z
              .url()
              .meta({
                description: 'A link to the Registration Schema for this Schema Response.',
                readOnly: false,
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Links to other entities or entity collections that have a relationship to the file entity.',
            readOnly: false,
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description: 'The type identifier of the Schema Response (`schema-response`).',
            readOnly: false,
          }),
      })
      .meta({
        examples: [
          {
            data: {
              attributes: {
                revision_justification: 'I made a mistake.',
                revision_responses: { Q1: 'updated response' },
              },
              type: 'schema-responses',
            },
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchemaResponsesSchemaResponseId = os
  .route({
    method: 'GET',
    path: '/schema_responses/{schema_response_id}',
    tags: ['Schema Responses'],
    summary: 'Retrieve a Schema Response',
    description:
      "This retrieves a single Schema response using it's id.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Schema Response, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
  })
  .input(z.object({ schema_response_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSchemaResponsesSchemaResponseId = os
  .route({
    method: 'DELETE',
    path: '/schema_responses/{schema_response_id}',
    tags: ['Schema Responses'],
    summary: 'Delete a Incomplete Schema Response',
    description:
      'This endpoint deletes a new Schema Response. Schema Responses can only be deleted in the `in_progress` state. Once a Schema Response is transitioned to an `approved` it is immutable and another Schema Response must be created to update the Schema Response for that registration.\n#### Returns\nReturns a JSON object with a `data` key containing an updated representation of the requested Schema Response, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    successStatus: 204,
  })
  .input(z.object({ schema_response_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSchemaResponsesSchemaResponseId = os
  .route({
    method: 'PATCH',
    path: '/schema_responses/{schema_response_id}',
    tags: ['Schema Responses'],
    summary: "Update a Registration's Schema Response",
    description:
      'Patching to this endpoint allows one to directly edit the revision responses on the Schema Response of a Registration if that Schema Response is in an `in_progress` state.\n#### Returns\nReturns a JSON object with a `data` key containing an updated representation of the requested Schema Response, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    successStatus: 201,
  })
  .input(
    z.object({
      schema_response_id: z.string(),
      attributes: z
        .object({
          date_created: z
            .int()
            .meta({ description: 'The date the Schema Response was created', readOnly: false })
            .exactOptional(),
          date_modified: z
            .int()
            .meta({
              description: 'The date the Schema Response was most recently changed.',
              readOnly: false,
            })
            .exactOptional(),
          date_submitted: z
            .int()
            .meta({
              description: 'The date the Schema Response was submitted for approval.',
              readOnly: false,
            })
            .exactOptional(),
          is_original_response: z
            .boolean()
            .meta({
              description:
                'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
              readOnly: false,
            })
            .exactOptional(),
          is_pending_current_user_approval: z
            .boolean()
            .meta({
              description:
                'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
              readOnly: false,
            })
            .exactOptional(),
          reviews_state: z
            .enum(['initial', 'in_progress', 'approved', 'pending_moderation'])
            .meta({
              description:
                'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
              readOnly: false,
            })
            .exactOptional(),
          revision_justification: z
            .string()
            .meta({
              description:
                'A user provided string representing the reason a new Schema Response was needed.',
              readOnly: false,
            })
            .exactOptional(),
          revision_responses: z
            .object({})
            .meta({
              description:
                'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
            })
            .exactOptional(),
          updated_response_keys: z
            .array(z.any())
            .meta({
              description:
                'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
              readOnly: true,
            })
            .exactOptional(),
        })
        .meta({ description: 'The properties of the Schema Response.', readOnly: false }),
      id: z
        .string()
        .meta({ description: 'The unique identifier of the Schema Response.', readOnly: true })
        .exactOptional(),
      links: z
        .object({
          self: z
            .url()
            .meta({
              description: 'A link to the detail page for a Schema Response.',
              readOnly: false,
            })
            .exactOptional(),
        })
        .meta({
          description: 'URLs to alternative representations of the Schema Response entity.',
          readOnly: false,
        })
        .exactOptional(),
      relationships: z
        .object({
          actions: z
            .url()
            .meta({
              description:
                'A link to the Registration Schema Actions endpoint for this Schema Response.',
              readOnly: false,
            })
            .exactOptional(),
          initiated_by: z
            .url()
            .meta({
              description: 'A link to the User who initiated the creation of the Schema Response.',
              readOnly: false,
            })
            .exactOptional(),
          registration: z
            .url()
            .meta({
              description: 'A link to the Registration for this Schema Response.',
              readOnly: false,
            })
            .exactOptional(),
          registration_schema: z
            .url()
            .meta({
              description: 'A link to the Registration Schema for this Schema Response.',
              readOnly: false,
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Links to other entities or entity collections that have a relationship to the file entity.',
          readOnly: false,
        })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description: 'The type identifier of the Schema Response (`schema-response`).',
          readOnly: false,
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchemaResponsesSchemaResponseIdActions = os
  .route({
    method: 'GET',
    path: '/schema_responses/{schema_response_id}/actions/',
    tags: ['Schema Response Actions'],
    summary: 'Retrieve a list of Schema Response Actions for a Schema Response',
    description:
      'This retrieves a paginated list of all Schema Response Actions created for a Schema Response.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Schema Response Actions, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(z.object({ schema_response_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSchemaResponsesSchemaResponseIdActions = os
  .route({
    method: 'POST',
    path: '/schema_responses/{schema_response_id}/actions/',
    tags: ['Schema Response Actions'],
    summary: 'Create a new Schema Response Action',
    description:
      'This creates a new Schema Response Action in order to trigger a state transition for a Schema Response.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Schema Response Actions, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
    successStatus: 201,
  })
  .input(z.object({ schema_response_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchemaResponsesSchemaResponseIdActionsSchemaResponseActionId = os
  .route({
    method: 'GET',
    path: '/schema_responses/{schema_response_id}/actions/{schema_response_action_id}',
    tags: ['Schema Response Actions'],
    summary: 'A Schema Response Action from a Schema Response',
    description:
      "Retrieves a Schema Response Action by it's ID.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Schema Response Actions, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
  })
  .input(z.object({ schema_response_id: z.string(), schema_response_action_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchemaResponsesSchemaResponseIdSchemaBlocks = os
  .route({
    method: 'GET',
    path: '/schema_responses/{schema_response_id}/schema_blocks/',
    tags: ['Registration Schema Blocks'],
    summary: 'Retrieve a list of Registration Schema Blocks for a Schema Response',
    description:
      'This returns a list of all the Registration Schema Blocks are contained in Registration Schema.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Registration Schemas, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(z.object({ schema_response_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchemaResponsesSchemaResponseIdSchemaBlocksSchemaResponseBlockId = os
  .route({
    method: 'GET',
    path: '/schema_responses/{schema_response_id}/schema_blocks/{schema_response_block_id}',
    tags: ['Registration Schema Blocks'],
    summary: 'Retrieve a Registration Schema Block',
    description:
      "This returns a Registration Schema Block by it's ID.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Registration Schemas, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
  })
  .input(z.object({ schema_response_id: z.string(), schema_response_block_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
