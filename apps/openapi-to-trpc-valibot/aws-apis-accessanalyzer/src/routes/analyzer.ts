import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(v.number(), v.integer()),
          type: v.picklist(['ACCOUNT', 'ORGANIZATION']),
        }),
      ),
    )
    .output(ListAnalyzersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyzer: t.procedure
    .input(
      v.object({
        analyzerName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The name of the analyzer to create.'),
        ),
        type: v.pipe(
          v.picklist(['ACCOUNT', 'ORGANIZATION']),
          v.description(
            'The type of analyzer to create. Only ACCOUNT and ORGANIZATION analyzers are supported. You can create only one analyzer per account per Region. You can create up to 5 analyzers per organization per Region.',
          ),
        ),
        archiveRules: v.optional(
          v.pipe(
            v.array(InlineArchiveRuleSchema),
            v.description(
              'Specifies the archive rules to add for the analyzer. Archive rules automatically archive findings that meet the criteria you define for the rule.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('The tags to apply to the analyzer.'),
          ),
        ),
        clientToken: v.optional(v.pipe(v.string(), v.description('A client token.'))),
      }),
    )
    .output(CreateAnalyzerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyzerAnalyzerNameArchiveRule: t.procedure
    .input(
      v.object({
        analyzerName: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ListArchiveRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyzerAnalyzerNameArchiveRule: t.procedure
    .input(
      v.object({
        analyzerName: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        ruleName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The name of the rule to create.'),
        ),
        filter: v.pipe(
          v.record(v.string(), CriterionSchema),
          v.description('The criteria for the rule.'),
        ),
        clientToken: v.optional(v.pipe(v.string(), v.description('A client token.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyzerAnalyzerName: t.procedure
    .input(
      v.object({
        analyzerName: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(GetAnalyzerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalyzerAnalyzerName: t.procedure
    .input(
      v.object({
        analyzerName: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        clientToken: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyzerAnalyzerNameArchiveRuleRuleName: t.procedure
    .input(
      v.object({
        analyzerName: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        ruleName: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(GetArchiveRuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyzerAnalyzerNameArchiveRuleRuleName: t.procedure
    .input(
      v.object({
        analyzerName: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        ruleName: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        filter: v.pipe(
          v.record(v.string(), CriterionSchema),
          v.description(
            'A filter to match for the rules to update. Only rules that match the filter are updated.',
          ),
        ),
        clientToken: v.optional(v.pipe(v.string(), v.description('A client token.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalyzerAnalyzerNameArchiveRuleRuleName: t.procedure
    .input(
      v.object({
        analyzerName: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        ruleName: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        clientToken: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
