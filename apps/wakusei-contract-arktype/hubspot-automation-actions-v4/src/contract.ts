import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  BatchInputCallbackCompletionBatchRequestSchema,
  CollectionResponsePublicActionDefinitionForwardPagingSchema,
  CollectionResponsePublicActionFunctionIdentifierNoPagingSchema,
  CollectionResponsePublicActionRevisionForwardPagingSchema,
  OutputFieldDefinitionSchema,
  PublicActionDefinitionRequiresObjectResponseSchema,
  PublicActionDefinitionSchema,
  PublicActionFunctionIdentifierSchema,
  PublicActionFunctionSchema,
  PublicActionLabelsSchema,
  PublicActionRevisionSchema,
  PublicConditionalSingleFieldDependencySchema,
  PublicExecutionTranslationRuleSchema,
  PublicInputFieldDefinitionSchema,
  PublicObjectRequestOptionsSchema,
  PublicSingleFieldDependencySchema,
} from './components'

export const contract = {
  getAutomationActions202609AppId: oc
    .route({
      method: 'GET',
      path: '/automation/actions/2026-09/{appId}',
      tags: ['Definitions'],
      summary: 'Retrieve custom action definitions',
      description: 'Retrieve custom workflow action definitions by app ID.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'after?': type('string'),
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(CollectionResponsePublicActionDefinitionForwardPagingSchema),
  postAutomationActions202609AppId: oc
    .route({
      method: 'POST',
      path: '/automation/actions/2026-09/{appId}',
      tags: ['Definitions'],
      summary: 'Create a new custom action definition',
      description: 'Create a new custom workflow action.',
      successStatus: 201,
      successDescription: 'successful operation',
    })
    .input(
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        actionUrl: type('string').describe('The URL endpoint where the action is executed.'),
        'archivedAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The timestamp indicating when the action was archived.'),
        'executionRules?': type(PublicExecutionTranslationRuleSchema)
          .array()
          .describe(
            'An array of PublicExecutionTranslationRule objects that define rules for executing the action.',
          ),
        functions: type(PublicActionFunctionSchema)
          .array()
          .describe(
            'An array of PublicActionFunction objects that define the functions associated with the action, including their type and source.',
          ),
        'inputFieldDependencies?': type(
          type(PublicSingleFieldDependencySchema).or(PublicConditionalSingleFieldDependencySchema),
        )
          .array()
          .describe(
            'An array that can contain either PublicSingleFieldDependency or PublicConditionalSingleFieldDependency objects, defining dependencies between input fields.',
          ),
        inputFields: type(PublicInputFieldDefinitionSchema)
          .array()
          .describe(
            'An array of PublicInputFieldDefinition objects defining the input fields required for the action.',
          ),
        labels: type({ '[string]': PublicActionLabelsSchema }).describe(
          'Holds various labels associated with the action, including names and descriptions.',
        ),
        'objectRequestOptions?': PublicObjectRequestOptionsSchema,
        objectTypes: type('string[]').describe(
          'An array of strings representing the types of objects associated with the action.',
        ),
        'outputFields?': type(OutputFieldDefinitionSchema)
          .array()
          .describe(
            'An array of OutputFieldDefinition objects specifying the output fields of the action.',
          ),
        published: type('boolean').describe(
          'Indicates whether the action is published and available for use.',
        ),
      }),
    )
    .output(PublicActionDefinitionSchema),
  getAutomationActions202609AppIdDefinitionId: oc
    .route({
      method: 'GET',
      path: '/automation/actions/2026-09/{appId}/{definitionId}',
      tags: ['Definitions'],
      summary: 'Retrieve a custom action definition',
      description: 'Retrieve a custom workflow action definition by ID.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: type('string'),
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(PublicActionDefinitionSchema),
  deleteAutomationActions202609AppIdDefinitionId: oc
    .route({
      method: 'DELETE',
      path: '/automation/actions/2026-09/{appId}/{definitionId}',
      tags: ['Definitions'],
      summary: 'Delete an action definition',
      description: 'Delete an action definition by ID.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: type('string'),
      }),
    ),
  patchAutomationActions202609AppIdDefinitionId: oc
    .route({
      method: 'PATCH',
      path: '/automation/actions/2026-09/{appId}/{definitionId}',
      tags: ['Definitions'],
      summary: 'Update an existing action definition',
      description: 'Update an existing action definition by ID.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: type('string'),
        'actionUrl?': type('string').describe('The URL endpoint where the action is executed.'),
        'executionRules?': type(PublicExecutionTranslationRuleSchema)
          .array()
          .describe(
            'An array of execution rules that define the conditions under which the action executes. Each item is a PublicExecutionTranslationRule object.',
          ),
        'inputFieldDependencies?': type(
          type(PublicSingleFieldDependencySchema).or(PublicConditionalSingleFieldDependencySchema),
        )
          .array()
          .describe(
            'An array of dependencies between input fields. Each item can be a PublicSingleFieldDependency or a PublicConditionalSingleFieldDependency.',
          ),
        'inputFields?': type(PublicInputFieldDefinitionSchema)
          .array()
          .describe(
            'An array of input field definitions required for the action. Each item is a PublicInputFieldDefinition object.',
          ),
        'labels?': type({ '[string]': PublicActionLabelsSchema }).describe(
          'Contains labels for the action, including names and descriptions.',
        ),
        'objectRequestOptions?': PublicObjectRequestOptionsSchema,
        'objectTypes?': type('string[]').describe(
          'An array of strings representing the types of objects associated with the action.',
        ),
        'outputFields?': type(OutputFieldDefinitionSchema)
          .array()
          .describe(
            'An array of output field definitions that the action will produce. Each item is an OutputFieldDefinition object.',
          ),
        'published?': type('boolean').describe(
          'Indicates whether the action is published and available for use.',
        ),
      }),
    )
    .output(PublicActionDefinitionSchema),
  getAutomationActions202609AppIdDefinitionIdFunctions: oc
    .route({
      method: 'GET',
      path: '/automation/actions/2026-09/{appId}/{definitionId}/functions',
      tags: ['Functions'],
      summary: 'Retrieve functions for a given definition',
      description: 'Retrieve all functions included in a definition.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: type('string'),
      }),
    )
    .output(CollectionResponsePublicActionFunctionIdentifierNoPagingSchema),
  getAutomationActions202609AppIdDefinitionIdFunctionsFunctionType: oc
    .route({
      method: 'GET',
      path: '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}',
      tags: ['Functions'],
      summary: 'Retrieve functions by a type for a given definition',
      description: 'Retrieve functions of a specific type for a given definition.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: type('string'),
        functionType: type(
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
        ),
      }),
    )
    .output(PublicActionFunctionSchema),
  putAutomationActions202609AppIdDefinitionIdFunctionsFunctionType: oc
    .route({
      method: 'PUT',
      path: '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}',
      tags: ['Functions'],
      summary: 'Insert a function for a definition',
      description: 'Add a function for a given definition.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: type('string'),
        functionType: type(
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
        ),
      }),
    )
    .output(PublicActionFunctionIdentifierSchema),
  deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionType: oc
    .route({
      method: 'DELETE',
      path: '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}',
      tags: ['Functions'],
      summary: 'Delete a function for a definition',
      description: 'Delete a function within a given definition.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: type('string'),
        functionType: type(
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
        ),
      }),
    ),
  getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId: oc
    .route({
      method: 'GET',
      path: '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}/{functionId}',
      tags: ['Functions'],
      summary: 'Retrieve a function from a given definition',
      description: 'Retrieve a specific function from a given definition.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: type('string'),
        functionId: type('string'),
        functionType: type(
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
        ),
      }),
    )
    .output(PublicActionFunctionSchema),
  putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId: oc
    .route({
      method: 'PUT',
      path: '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}/{functionId}',
      tags: ['Functions'],
      summary: 'Update a function for a definition',
      description: 'Update a function for a given definition by ID.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: type('string'),
        functionId: type('string'),
        functionType: type(
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
        ),
      }),
    )
    .output(PublicActionFunctionIdentifierSchema),
  deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId: oc
    .route({
      method: 'DELETE',
      path: '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}/{functionId}',
      tags: ['Functions'],
      summary: 'Archive a function for a definition',
      description: 'Archive a function for a specific definition.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: type('string'),
        functionId: type('string'),
        functionType: type(
          "'POST_ACTION_EXECUTION' | 'POST_FETCH_OPTIONS' | 'PRE_ACTION_EXECUTION' | 'PRE_FETCH_OPTIONS'",
        ),
      }),
    ),
  getAutomationActions202609AppIdDefinitionIdRequiresObject: oc
    .route({
      method: 'GET',
      path: '/automation/actions/2026-09/{appId}/{definitionId}/requires-object',
      tags: ['Definitions'],
      summary: 'Retrieve the object requirement status for a custom action definition.',
      description: 'Retrieve whether a custom action definition requires an object.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: type('string'),
      }),
    )
    .output(PublicActionDefinitionRequiresObjectResponseSchema),
  postAutomationActions202609AppIdDefinitionIdRequiresObject: oc
    .route({
      method: 'POST',
      path: '/automation/actions/2026-09/{appId}/{definitionId}/requires-object',
      tags: ['Definitions'],
      summary: 'Set the object requirement for a custom action definition.',
      description: 'Set whether a custom action definition requires an object.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: type('string'),
        requiresObject: type('boolean').describe(
          'Indicates whether a custom action definition requires an associated object.',
        ),
      }),
    ),
  getAutomationActions202609AppIdDefinitionIdRevisions: oc
    .route({
      method: 'GET',
      path: '/automation/actions/2026-09/{appId}/{definitionId}/revisions',
      tags: ['Revisions'],
      summary: 'Retrieve revisions for a given definition',
      description: 'Retrieve the versions of a definition by ID.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: type('string'),
        'after?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(CollectionResponsePublicActionRevisionForwardPagingSchema),
  getAutomationActions202609AppIdDefinitionIdRevisionsRevisionId: oc
    .route({
      method: 'GET',
      path: '/automation/actions/2026-09/{appId}/{definitionId}/revisions/{revisionId}',
      tags: ['Revisions'],
      summary: 'Retrieve a specific revision of a definition',
      description: 'Retrieve a specific revision of a definition by revision ID.',
      successDescription: 'successful operation',
    })
    .input(
      type({
        appId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        definitionId: type('string'),
        revisionId: type('string'),
      }),
    )
    .output(PublicActionRevisionSchema),
  postAutomationActionsCallbacks202609Complete: oc
    .route({
      method: 'POST',
      path: '/automation/actions/callbacks/2026-09/complete',
      tags: ['Callbacks'],
      summary: 'Complete a batch of callbacks',
      description: 'Complete a batch of blocked action executions.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(BatchInputCallbackCompletionBatchRequestSchema),
  postAutomationActionsCallbacks202609CallbackIdComplete: oc
    .route({
      method: 'POST',
      path: '/automation/actions/callbacks/2026-09/{callbackId}/complete',
      tags: ['Callbacks'],
      summary: 'Completes a callback',
      description: 'Complete a specific blocked action execution by ID.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      type({
        callbackId: type('string'),
        'failureReasonType?': type('string').describe(
          'Indicates the reason for the failure of a callback completion.',
        ),
        outputFields: type({ '[string]': 'string' }).describe(
          'Contains the output fields associated with the callback, with each field represented as a key-value pair.',
        ),
        typedOutputs: type({}).describe(
          'Holds the typed outputs related to the callback, structured as an object.',
        ),
      }),
    ),
}
