import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateAnalyzerResponseSchema,
  CriterionSchema,
  GetAnalyzerResponseSchema,
  GetArchiveRuleResponseSchema,
  InlineArchiveRuleSchema,
  ListAnalyzersResponseSchema,
  ListArchiveRulesResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const analyzerRouter = t.router({
  getAnalyzer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          type: Schema.optionalKey(Schema.Literals(['ACCOUNT', 'ORGANIZATION'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAnalyzersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyzer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analyzerName: Schema.String.check(
            Schema.isPattern(/[A-Za-z][A-Za-z0-9_.-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The name of the analyzer to create.' }),
          type: Schema.Literals(['ACCOUNT', 'ORGANIZATION']).annotate({
            description:
              'The type of analyzer to create. Only ACCOUNT and ORGANIZATION analyzers are supported. You can create only one analyzer per account per Region. You can create up to 5 analyzers per organization per Region.',
          }),
          archiveRules: Schema.optionalKey(
            Schema.Array(InlineArchiveRuleSchema).annotate({
              description:
                'Specifies the archive rules to add for the analyzer. Archive rules automatically archive findings that meet the criteria you define for the rule.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'The tags to apply to the analyzer.',
            }),
          ),
          clientToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'A client token.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateAnalyzerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyzerAnalyzerNameArchiveRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analyzerName: Schema.String.check(
            Schema.isPattern(/[A-Za-z][A-Za-z0-9_.-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListArchiveRulesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyzerAnalyzerNameArchiveRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analyzerName: Schema.String.check(
            Schema.isPattern(/[A-Za-z][A-Za-z0-9_.-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          ruleName: Schema.String.check(
            Schema.isPattern(/[A-Za-z][A-Za-z0-9_.-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The name of the rule to create.' }),
          filter: Schema.Record(Schema.String, CriterionSchema).annotate({
            description: 'The criteria for the rule.',
          }),
          clientToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'A client token.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyzerAnalyzerName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analyzerName: Schema.String.check(
            Schema.isPattern(/[A-Za-z][A-Za-z0-9_.-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAnalyzerResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalyzerAnalyzerName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analyzerName: Schema.String.check(
            Schema.isPattern(/[A-Za-z][A-Za-z0-9_.-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          clientToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyzerAnalyzerNameArchiveRuleRuleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analyzerName: Schema.String.check(
            Schema.isPattern(/[A-Za-z][A-Za-z0-9_.-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          ruleName: Schema.String.check(
            Schema.isPattern(/[A-Za-z][A-Za-z0-9_.-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetArchiveRuleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyzerAnalyzerNameArchiveRuleRuleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analyzerName: Schema.String.check(
            Schema.isPattern(/[A-Za-z][A-Za-z0-9_.-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          ruleName: Schema.String.check(
            Schema.isPattern(/[A-Za-z][A-Za-z0-9_.-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          filter: Schema.Record(Schema.String, CriterionSchema).annotate({
            description:
              'A filter to match for the rules to update. Only rules that match the filter are updated.',
          }),
          clientToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'A client token.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalyzerAnalyzerNameArchiveRuleRuleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analyzerName: Schema.String.check(
            Schema.isPattern(/[A-Za-z][A-Za-z0-9_.-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          ruleName: Schema.String.check(
            Schema.isPattern(/[A-Za-z][A-Za-z0-9_.-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          clientToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
