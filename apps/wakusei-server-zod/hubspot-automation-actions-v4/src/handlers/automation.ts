import { os } from '@orpc/server'
import * as z from 'zod'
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
} from '../components'

export const getAutomationActions202609AppId = os
  .route({
    method: 'GET',
    path: '/automation/actions/2026-09/{appId}',
    tags: ['Definitions'],
    summary: 'Retrieve custom action definitions',
    description: 'Retrieve custom workflow action definitions by app ID.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      archived: z
        .stringbool()
        .default(false)
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponsePublicActionDefinitionForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationActions202609AppId = os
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
    z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      actionUrl: z
        .string()
        .meta({ description: 'The URL endpoint where the action is executed.', examples: [null] }),
      archivedAt: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'The timestamp indicating when the action was archived.',
          examples: [null],
        })
        .exactOptional(),
      executionRules: z
        .array(PublicExecutionTranslationRuleSchema)
        .meta({
          description:
            'An array of PublicExecutionTranslationRule objects that define rules for executing the action.',
          examples: [null],
        })
        .exactOptional(),
      functions: z
        .array(PublicActionFunctionSchema)
        .meta({
          description:
            'An array of PublicActionFunction objects that define the functions associated with the action, including their type and source.',
          examples: [null],
        }),
      inputFieldDependencies: z
        .array(
          z
            .xor([PublicSingleFieldDependencySchema, PublicConditionalSingleFieldDependencySchema])
            .meta({ examples: [null] }),
        )
        .meta({
          description:
            'An array that can contain either PublicSingleFieldDependency or PublicConditionalSingleFieldDependency objects, defining dependencies between input fields.',
          examples: [null],
        })
        .exactOptional(),
      inputFields: z
        .array(PublicInputFieldDefinitionSchema)
        .meta({
          description:
            'An array of PublicInputFieldDefinition objects defining the input fields required for the action.',
          examples: [null],
        }),
      labels: z
        .record(z.string(), PublicActionLabelsSchema)
        .meta({
          description:
            'Holds various labels associated with the action, including names and descriptions.',
          examples: [null],
        }),
      objectRequestOptions: PublicObjectRequestOptionsSchema.exactOptional(),
      objectTypes: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description:
            'An array of strings representing the types of objects associated with the action.',
          examples: [null],
        }),
      outputFields: z
        .array(OutputFieldDefinitionSchema)
        .meta({
          description:
            'An array of OutputFieldDefinition objects specifying the output fields of the action.',
          examples: [null],
        })
        .exactOptional(),
      published: z
        .boolean()
        .meta({
          description: 'Indicates whether the action is published and available for use.',
          examples: [null],
        }),
    }),
  )
  .output(PublicActionDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActions202609AppIdDefinitionId = os
  .route({
    method: 'GET',
    path: '/automation/actions/2026-09/{appId}/{definitionId}',
    tags: ['Definitions'],
    summary: 'Retrieve a custom action definition',
    description: 'Retrieve a custom workflow action definition by ID.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      definitionId: z.string().meta({ examples: [null] }),
      archived: z
        .stringbool()
        .default(false)
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(PublicActionDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAutomationActions202609AppIdDefinitionId = os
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
    z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      definitionId: z.string().meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAutomationActions202609AppIdDefinitionId = os
  .route({
    method: 'PATCH',
    path: '/automation/actions/2026-09/{appId}/{definitionId}',
    tags: ['Definitions'],
    summary: 'Update an existing action definition',
    description: 'Update an existing action definition by ID.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      definitionId: z.string().meta({ examples: [null] }),
      actionUrl: z
        .string()
        .meta({ description: 'The URL endpoint where the action is executed.', examples: [null] })
        .exactOptional(),
      executionRules: z
        .array(PublicExecutionTranslationRuleSchema)
        .meta({
          description:
            'An array of execution rules that define the conditions under which the action executes. Each item is a PublicExecutionTranslationRule object.',
          examples: [null],
        })
        .exactOptional(),
      inputFieldDependencies: z
        .array(
          z
            .xor([PublicSingleFieldDependencySchema, PublicConditionalSingleFieldDependencySchema])
            .meta({ examples: [null] }),
        )
        .meta({
          description:
            'An array of dependencies between input fields. Each item can be a PublicSingleFieldDependency or a PublicConditionalSingleFieldDependency.',
          examples: [null],
        })
        .exactOptional(),
      inputFields: z
        .array(PublicInputFieldDefinitionSchema)
        .meta({
          description:
            'An array of input field definitions required for the action. Each item is a PublicInputFieldDefinition object.',
          examples: [null],
        })
        .exactOptional(),
      labels: z
        .record(z.string(), PublicActionLabelsSchema)
        .meta({
          description: 'Contains labels for the action, including names and descriptions.',
          examples: [null],
        })
        .exactOptional(),
      objectRequestOptions: PublicObjectRequestOptionsSchema.exactOptional(),
      objectTypes: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description:
            'An array of strings representing the types of objects associated with the action.',
          examples: [null],
        })
        .exactOptional(),
      outputFields: z
        .array(OutputFieldDefinitionSchema)
        .meta({
          description:
            'An array of output field definitions that the action will produce. Each item is an OutputFieldDefinition object.',
          examples: [null],
        })
        .exactOptional(),
      published: z
        .boolean()
        .meta({
          description: 'Indicates whether the action is published and available for use.',
          examples: [null],
        })
        .exactOptional(),
    }),
  )
  .output(PublicActionDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActions202609AppIdDefinitionIdFunctions = os
  .route({
    method: 'GET',
    path: '/automation/actions/2026-09/{appId}/{definitionId}/functions',
    tags: ['Functions'],
    summary: 'Retrieve functions for a given definition',
    description: 'Retrieve all functions included in a definition.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      definitionId: z.string().meta({ examples: [null] }),
    }),
  )
  .output(CollectionResponsePublicActionFunctionIdentifierNoPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActions202609AppIdDefinitionIdFunctionsFunctionType = os
  .route({
    method: 'GET',
    path: '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}',
    tags: ['Functions'],
    summary: 'Retrieve functions by a type for a given definition',
    description: 'Retrieve functions of a specific type for a given definition.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      definitionId: z.string().meta({ examples: [null] }),
      functionType: z
        .enum([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ])
        .meta({ examples: [null] }),
    }),
  )
  .output(PublicActionFunctionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAutomationActions202609AppIdDefinitionIdFunctionsFunctionType = os
  .route({
    method: 'PUT',
    path: '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}',
    tags: ['Functions'],
    summary: 'Insert a function for a definition',
    description: 'Add a function for a given definition.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      definitionId: z.string().meta({ examples: [null] }),
      functionType: z
        .enum([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ])
        .meta({ examples: [null] }),
    }),
  )
  .output(PublicActionFunctionIdentifierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionType = os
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
    z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      definitionId: z.string().meta({ examples: [null] }),
      functionType: z
        .enum([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ])
        .meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId = os
  .route({
    method: 'GET',
    path: '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}/{functionId}',
    tags: ['Functions'],
    summary: 'Retrieve a function from a given definition',
    description: 'Retrieve a specific function from a given definition.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      definitionId: z.string().meta({ examples: [null] }),
      functionId: z.string().meta({ examples: [null] }),
      functionType: z
        .enum([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ])
        .meta({ examples: [null] }),
    }),
  )
  .output(PublicActionFunctionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId = os
  .route({
    method: 'PUT',
    path: '/automation/actions/2026-09/{appId}/{definitionId}/functions/{functionType}/{functionId}',
    tags: ['Functions'],
    summary: 'Update a function for a definition',
    description: 'Update a function for a given definition by ID.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      definitionId: z.string().meta({ examples: [null] }),
      functionId: z.string().meta({ examples: [null] }),
      functionType: z
        .enum([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ])
        .meta({ examples: [null] }),
    }),
  )
  .output(PublicActionFunctionIdentifierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId = os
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
    z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      definitionId: z.string().meta({ examples: [null] }),
      functionId: z.string().meta({ examples: [null] }),
      functionType: z
        .enum([
          'POST_ACTION_EXECUTION',
          'POST_FETCH_OPTIONS',
          'PRE_ACTION_EXECUTION',
          'PRE_FETCH_OPTIONS',
        ])
        .meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActions202609AppIdDefinitionIdRequiresObject = os
  .route({
    method: 'GET',
    path: '/automation/actions/2026-09/{appId}/{definitionId}/requires-object',
    tags: ['Definitions'],
    summary: 'Retrieve the object requirement status for a custom action definition.',
    description: 'Retrieve whether a custom action definition requires an object.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      definitionId: z.string().meta({ examples: [null] }),
    }),
  )
  .output(PublicActionDefinitionRequiresObjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationActions202609AppIdDefinitionIdRequiresObject = os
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
    z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      definitionId: z.string().meta({ examples: [null] }),
      requiresObject: z
        .boolean()
        .meta({
          description:
            'Indicates whether a custom action definition requires an associated object.',
          examples: [null],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActions202609AppIdDefinitionIdRevisions = os
  .route({
    method: 'GET',
    path: '/automation/actions/2026-09/{appId}/{definitionId}/revisions',
    tags: ['Revisions'],
    summary: 'Retrieve revisions for a given definition',
    description: 'Retrieve the versions of a definition by ID.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      definitionId: z.string().meta({ examples: [null] }),
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponsePublicActionRevisionForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAutomationActions202609AppIdDefinitionIdRevisionsRevisionId = os
  .route({
    method: 'GET',
    path: '/automation/actions/2026-09/{appId}/{definitionId}/revisions/{revisionId}',
    tags: ['Revisions'],
    summary: 'Retrieve a specific revision of a definition',
    description: 'Retrieve a specific revision of a definition by revision ID.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      definitionId: z.string().meta({ examples: [null] }),
      revisionId: z.string().meta({ examples: [null] }),
    }),
  )
  .output(PublicActionRevisionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationActionsCallbacks202609Complete = os
  .route({
    method: 'POST',
    path: '/automation/actions/callbacks/2026-09/complete',
    tags: ['Callbacks'],
    summary: 'Complete a batch of callbacks',
    description: 'Complete a batch of blocked action executions.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(BatchInputCallbackCompletionBatchRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAutomationActionsCallbacks202609CallbackIdComplete = os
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
    z.object({
      callbackId: z.string().meta({ examples: [null] }),
      failureReasonType: z
        .string()
        .meta({
          description: 'Indicates the reason for the failure of a callback completion.',
          examples: [null],
        })
        .exactOptional(),
      outputFields: z
        .record(z.string(), z.string().meta({ examples: [null] }))
        .meta({
          description:
            'Contains the output fields associated with the callback, with each field represented as a key-value pair.',
          examples: [null],
        }),
      typedOutputs: z
        .object({})
        .meta({
          description: 'Holds the typed outputs related to the callback, structured as an object.',
          examples: [null],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
