import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const automationRouter = t.router({
  getAutomationActions202609AppId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(CollectionResponsePublicActionDefinitionForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActions202609AppId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .output(PublicActionDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        archived: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [null] })),
      }),
    )
    .output(PublicActionDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActions202609AppIdDefinitionId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAutomationActions202609AppIdDefinitionId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .output(PublicActionDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdFunctions: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(CollectionResponsePublicActionFunctionIdentifierNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdFunctionsFunctionType: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .output(PublicActionFunctionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationActions202609AppIdDefinitionIdFunctionsFunctionType: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .output(PublicActionFunctionIdentifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionType: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .output(PublicActionFunctionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .output(PublicActionFunctionIdentifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdRequiresObject: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(PublicActionDefinitionRequiresObjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActions202609AppIdDefinitionIdRequiresObject: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdRevisions: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        after: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(CollectionResponsePublicActionRevisionForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdRevisionsRevisionId: t.procedure
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        definitionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        revisionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
