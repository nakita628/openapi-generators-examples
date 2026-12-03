import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      attributes: type({
        'date_created?': type('number.integer').describe(
          'The date the Schema Response was created',
        ),
        'date_modified?': type('number.integer').describe(
          'The date the Schema Response was most recently changed.',
        ),
        'date_submitted?': type('number.integer').describe(
          'The date the Schema Response was submitted for approval.',
        ),
        'is_original_response?': type('boolean').describe(
          'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
        ),
        'is_pending_current_user_approval?': type('boolean').describe(
          'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
        ),
        'reviews_state?': type(
          "'initial' | 'in_progress' | 'approved' | 'pending_moderation'",
        ).describe(
          'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
        ),
        'revision_justification?': type('string').describe(
          'A user provided string representing the reason a new Schema Response was needed.',
        ),
        'revision_responses?': type({}).describe(
          'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
        ),
        'updated_response_keys?': type('unknown[]').describe(
          'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
        ),
      }).describe('The properties of the Schema Response.'),
      'id?': type('string').describe('The unique identifier of the Schema Response.'),
      'links?': type({
        'self?': type('string.url').describe('A link to the detail page for a Schema Response.'),
      }).describe('URLs to alternative representations of the Schema Response entity.'),
      'relationships?': type({
        'actions?': type('string.url').describe(
          'A link to the Registration Schema Actions endpoint for this Schema Response.',
        ),
        'initiated_by?': type('string.url').describe(
          'A link to the User who initiated the creation of the Schema Response.',
        ),
        'registration?': type('string.url').describe(
          'A link to the Registration for this Schema Response.',
        ),
        'registration_schema?': type('string.url').describe(
          'A link to the Registration Schema for this Schema Response.',
        ),
      }).describe(
        'Links to other entities or entity collections that have a relationship to the file entity.',
      ),
      type: type('string').describe(
        'The type identifier of the Schema Response (`schema-response`).',
      ),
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
  .input(type({ schema_response_id: type('string') }))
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
  .input(type({ schema_response_id: type('string') }))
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
    type({
      schema_response_id: type('string'),
      attributes: type({
        'date_created?': type('number.integer').describe(
          'The date the Schema Response was created',
        ),
        'date_modified?': type('number.integer').describe(
          'The date the Schema Response was most recently changed.',
        ),
        'date_submitted?': type('number.integer').describe(
          'The date the Schema Response was submitted for approval.',
        ),
        'is_original_response?': type('boolean').describe(
          'A bool that represents whether the Schema Response is the original one that was made when the registration was created.',
        ),
        'is_pending_current_user_approval?': type('boolean').describe(
          'A bool that represents whether the Schema Response needs the current user to approve the state transition.',
        ),
        'reviews_state?': type(
          "'initial' | 'in_progress' | 'approved' | 'pending_moderation'",
        ).describe(
          'A string that represents Schema Response state. `initial` is the state of a Schema Response on a newly registered Registration, to edit a Schema Response you must create a Schema Response Action that triggers a new submission.',
        ),
        'revision_justification?': type('string').describe(
          'A user provided string representing the reason a new Schema Response was needed.',
        ),
        'revision_responses?': type({}).describe(
          'A dictionary object representing responses to to the revision where the key is the block key for that the response. For example in the registration response `{"q1": "Answer 1"}` the block key is `q1`..',
        ),
        'updated_response_keys?': type('unknown[]').describe(
          'A list of strings which the response keys for Registration Response Blocks that were updated from the previous schema.',
        ),
      }).describe('The properties of the Schema Response.'),
      'id?': type('string').describe('The unique identifier of the Schema Response.'),
      'links?': type({
        'self?': type('string.url').describe('A link to the detail page for a Schema Response.'),
      }).describe('URLs to alternative representations of the Schema Response entity.'),
      'relationships?': type({
        'actions?': type('string.url').describe(
          'A link to the Registration Schema Actions endpoint for this Schema Response.',
        ),
        'initiated_by?': type('string.url').describe(
          'A link to the User who initiated the creation of the Schema Response.',
        ),
        'registration?': type('string.url').describe(
          'A link to the Registration for this Schema Response.',
        ),
        'registration_schema?': type('string.url').describe(
          'A link to the Registration Schema for this Schema Response.',
        ),
      }).describe(
        'Links to other entities or entity collections that have a relationship to the file entity.',
      ),
      type: type('string').describe(
        'The type identifier of the Schema Response (`schema-response`).',
      ),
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
  .input(type({ schema_response_id: type('string') }))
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
  .input(type({ schema_response_id: type('string') }))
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
  .input(type({ schema_response_id: type('string'), schema_response_action_id: type('string') }))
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
  .input(type({ schema_response_id: type('string') }))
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
  .input(type({ schema_response_id: type('string'), schema_response_block_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
