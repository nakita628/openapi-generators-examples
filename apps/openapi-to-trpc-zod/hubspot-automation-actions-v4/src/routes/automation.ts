import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const automationRouter = t.router({
  getAutomationActions202609AppId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponsePublicActionDefinitionForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActions202609AppId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        actionUrl: z
          .string()
          .meta({
            description: 'The URL endpoint where the action is executed.',
            examples: [null],
          }),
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
              .xor([
                PublicSingleFieldDependencySchema,
                PublicConditionalSingleFieldDependencySchema,
              ])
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        definitionId: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PublicActionDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActions202609AppIdDefinitionId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        definitionId: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAutomationActions202609AppIdDefinitionId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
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
              .xor([
                PublicSingleFieldDependencySchema,
                PublicConditionalSingleFieldDependencySchema,
              ])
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdFunctions: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        definitionId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(CollectionResponsePublicActionFunctionIdentifierNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdFunctionsFunctionType: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationActions202609AppIdDefinitionIdFunctionsFunctionType: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionType: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdRequiresObject: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        definitionId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(PublicActionDefinitionRequiresObjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActions202609AppIdDefinitionIdRequiresObject: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdRevisions: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        definitionId: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponsePublicActionRevisionForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdRevisionsRevisionId: t.procedure
    .input(
      z.object({
        appId: z.int32().meta({ examples: [null] }),
        definitionId: z.string().meta({ examples: [null] }),
        revisionId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(PublicActionRevisionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActionsCallbacks202609Complete: t.procedure
    .input(BatchInputCallbackCompletionBatchRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActionsCallbacks202609CallbackIdComplete: t.procedure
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
            description:
              'Holds the typed outputs related to the callback, structured as an object.',
            examples: [null],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
