import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean', examples: [null] }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ examples: [null], default: false }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        actionUrl: v.pipe(
          v.string(),
          v.description('The URL endpoint where the action is executed.'),
          v.metadata({ examples: [null] }),
        ),
        archivedAt: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The timestamp indicating when the action was archived.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        executionRules: v.optional(
          v.pipe(
            v.array(PublicExecutionTranslationRuleSchema),
            v.description(
              'An array of PublicExecutionTranslationRule objects that define rules for executing the action.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        functions: v.pipe(
          v.array(PublicActionFunctionSchema),
          v.description(
            'An array of PublicActionFunction objects that define the functions associated with the action, including their type and source.',
          ),
          v.metadata({ examples: [null] }),
        ),
        inputFieldDependencies: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.union([
                  PublicSingleFieldDependencySchema,
                  PublicConditionalSingleFieldDependencySchema,
                ]),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.description(
              'An array that can contain either PublicSingleFieldDependency or PublicConditionalSingleFieldDependency objects, defining dependencies between input fields.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        inputFields: v.pipe(
          v.array(PublicInputFieldDefinitionSchema),
          v.description(
            'An array of PublicInputFieldDefinition objects defining the input fields required for the action.',
          ),
          v.metadata({ examples: [null] }),
        ),
        labels: v.pipe(
          v.record(v.string(), PublicActionLabelsSchema),
          v.description(
            'Holds various labels associated with the action, including names and descriptions.',
          ),
          v.metadata({ examples: [null] }),
        ),
        objectRequestOptions: v.optional(PublicObjectRequestOptionsSchema),
        objectTypes: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings representing the types of objects associated with the action.',
          ),
          v.metadata({ examples: [null] }),
        ),
        outputFields: v.optional(
          v.pipe(
            v.array(OutputFieldDefinitionSchema),
            v.description(
              'An array of OutputFieldDefinition objects specifying the output fields of the action.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        published: v.pipe(
          v.boolean(),
          v.description('Indicates whether the action is published and available for use.'),
          v.metadata({ examples: [null] }),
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.metadata({ type: 'boolean', examples: [null] }),
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
              'false',
            ),
            v.metadata({ examples: [null], default: false }),
          ),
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        actionUrl: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL endpoint where the action is executed.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        executionRules: v.optional(
          v.pipe(
            v.array(PublicExecutionTranslationRuleSchema),
            v.description(
              'An array of execution rules that define the conditions under which the action executes. Each item is a PublicExecutionTranslationRule object.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        inputFieldDependencies: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.union([
                  PublicSingleFieldDependencySchema,
                  PublicConditionalSingleFieldDependencySchema,
                ]),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.description(
              'An array of dependencies between input fields. Each item can be a PublicSingleFieldDependency or a PublicConditionalSingleFieldDependency.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        inputFields: v.optional(
          v.pipe(
            v.array(PublicInputFieldDefinitionSchema),
            v.description(
              'An array of input field definitions required for the action. Each item is a PublicInputFieldDefinition object.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), PublicActionLabelsSchema),
            v.description('Contains labels for the action, including names and descriptions.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        objectRequestOptions: v.optional(PublicObjectRequestOptionsSchema),
        objectTypes: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.description(
              'An array of strings representing the types of objects associated with the action.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        outputFields: v.optional(
          v.pipe(
            v.array(OutputFieldDefinitionSchema),
            v.description(
              'An array of output field definitions that the action will produce. Each item is an OutputFieldDefinition object.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        published: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether the action is published and available for use.'),
            v.metadata({ examples: [null] }),
          ),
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        functionType: v.pipe(
          v.picklist([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]),
          v.metadata({ examples: [null] }),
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        functionType: v.pipe(
          v.picklist([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]),
          v.metadata({ examples: [null] }),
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        functionType: v.pipe(
          v.picklist([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]),
          v.metadata({ examples: [null] }),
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        functionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        functionType: v.pipe(
          v.picklist([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]),
          v.metadata({ examples: [null] }),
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        functionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        functionType: v.pipe(
          v.picklist([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]),
          v.metadata({ examples: [null] }),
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        functionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        functionType: v.pipe(
          v.picklist([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]),
          v.metadata({ examples: [null] }),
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        requiresObject: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether a custom action definition requires an associated object.',
          ),
          v.metadata({ examples: [null] }),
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                examples: [null],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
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
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              examples: [null],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        revisionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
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
      v.object({
        callbackId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        failureReasonType: v.optional(
          v.pipe(
            v.string(),
            v.description('Indicates the reason for the failure of a callback completion.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        outputFields: v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'Contains the output fields associated with the callback, with each field represented as a key-value pair.',
          ),
          v.metadata({ examples: [null] }),
        ),
        typedOutputs: v.pipe(
          v.partial(v.object({})),
          v.description(
            'Holds the typed outputs related to the callback, structured as an object.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
}
