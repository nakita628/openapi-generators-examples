import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { jsonSchemaExamples: [null] },
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponsePublicActionDefinitionForwardPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActions202609AppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          actionUrl: Schema.String.annotate({
            description: 'The URL endpoint where the action is executed.',
            jsonSchemaExamples: [null],
          }),
          archivedAt: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The timestamp indicating when the action was archived.',
                jsonSchemaExamples: [null],
              }),
          ),
          executionRules: Schema.optionalKey(
            Schema.Array(PublicExecutionTranslationRuleSchema).annotate({
              description:
                'An array of PublicExecutionTranslationRule objects that define rules for executing the action.',
              jsonSchemaExamples: [null],
            }),
          ),
          functions: Schema.Array(PublicActionFunctionSchema).annotate({
            description:
              'An array of PublicActionFunction objects that define the functions associated with the action, including their type and source.',
            jsonSchemaExamples: [null],
          }),
          inputFieldDependencies: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                PublicSingleFieldDependencySchema,
                PublicConditionalSingleFieldDependencySchema,
              ]).annotate({ jsonSchemaExamples: [null] }),
            ).annotate({
              description:
                'An array that can contain either PublicSingleFieldDependency or PublicConditionalSingleFieldDependency objects, defining dependencies between input fields.',
              jsonSchemaExamples: [null],
            }),
          ),
          inputFields: Schema.Array(PublicInputFieldDefinitionSchema).annotate({
            description:
              'An array of PublicInputFieldDefinition objects defining the input fields required for the action.',
            jsonSchemaExamples: [null],
          }),
          labels: Schema.Record(Schema.String, PublicActionLabelsSchema).annotate({
            description:
              'Holds various labels associated with the action, including names and descriptions.',
            jsonSchemaExamples: [null],
          }),
          objectRequestOptions: Schema.optionalKey(PublicObjectRequestOptionsSchema),
          objectTypes: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description:
              'An array of strings representing the types of objects associated with the action.',
            jsonSchemaExamples: [null],
          }),
          outputFields: Schema.optionalKey(
            Schema.Array(OutputFieldDefinitionSchema).annotate({
              description:
                'An array of OutputFieldDefinition objects specifying the output fields of the action.',
              jsonSchemaExamples: [null],
            }),
          ),
          published: Schema.Boolean.annotate({
            description: 'Indicates whether the action is published and available for use.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicActionDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          archived: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { jsonSchemaExamples: [null] },
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicActionDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActions202609AppIdDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAutomationActions202609AppIdDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          actionUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL endpoint where the action is executed.',
              jsonSchemaExamples: [null],
            }),
          ),
          executionRules: Schema.optionalKey(
            Schema.Array(PublicExecutionTranslationRuleSchema).annotate({
              description:
                'An array of execution rules that define the conditions under which the action executes. Each item is a PublicExecutionTranslationRule object.',
              jsonSchemaExamples: [null],
            }),
          ),
          inputFieldDependencies: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                PublicSingleFieldDependencySchema,
                PublicConditionalSingleFieldDependencySchema,
              ]).annotate({ jsonSchemaExamples: [null] }),
            ).annotate({
              description:
                'An array of dependencies between input fields. Each item can be a PublicSingleFieldDependency or a PublicConditionalSingleFieldDependency.',
              jsonSchemaExamples: [null],
            }),
          ),
          inputFields: Schema.optionalKey(
            Schema.Array(PublicInputFieldDefinitionSchema).annotate({
              description:
                'An array of input field definitions required for the action. Each item is a PublicInputFieldDefinition object.',
              jsonSchemaExamples: [null],
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, PublicActionLabelsSchema).annotate({
              description: 'Contains labels for the action, including names and descriptions.',
              jsonSchemaExamples: [null],
            }),
          ),
          objectRequestOptions: Schema.optionalKey(PublicObjectRequestOptionsSchema),
          objectTypes: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              description:
                'An array of strings representing the types of objects associated with the action.',
              jsonSchemaExamples: [null],
            }),
          ),
          outputFields: Schema.optionalKey(
            Schema.Array(OutputFieldDefinitionSchema).annotate({
              description:
                'An array of output field definitions that the action will produce. Each item is an OutputFieldDefinition object.',
              jsonSchemaExamples: [null],
            }),
          ),
          published: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the action is published and available for use.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicActionDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdFunctions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(CollectionResponsePublicActionFunctionIdentifierNoPagingSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdFunctionsFunctionType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionType: Schema.Literals([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicActionFunctionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationActions202609AppIdDefinitionIdFunctionsFunctionType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionType: Schema.Literals([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicActionFunctionIdentifierSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionType: Schema.Literals([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionType: Schema.Literals([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicActionFunctionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionType: Schema.Literals([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicActionFunctionIdentifierSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationActions202609AppIdDefinitionIdFunctionsFunctionTypeFunctionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionType: Schema.Literals([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdRequiresObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicActionDefinitionRequiresObjectResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActions202609AppIdDefinitionIdRequiresObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          requiresObject: Schema.Boolean.annotate({
            description:
              'Indicates whether a custom action definition requires an associated object.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdRevisions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponsePublicActionRevisionForwardPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationActions202609AppIdDefinitionIdRevisionsRevisionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          revisionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicActionRevisionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActionsCallbacks202609Complete: t.procedure
    .input(Schema.toStandardSchemaV1(BatchInputCallbackCompletionBatchRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationActionsCallbacks202609CallbackIdComplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callbackId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          failureReasonType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Indicates the reason for the failure of a callback completion.',
              jsonSchemaExamples: [null],
            }),
          ),
          outputFields: Schema.Record(
            Schema.String,
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description:
              'Contains the output fields associated with the callback, with each field represented as a key-value pair.',
            jsonSchemaExamples: [null],
          }),
          typedOutputs: Schema.Struct({}).annotate({
            description:
              'Holds the typed outputs related to the callback, structured as an object.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
