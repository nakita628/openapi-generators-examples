import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
        type: z.enum(['ACCOUNT', 'ORGANIZATION']).exactOptional(),
      }),
    )
    .output(ListAnalyzersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyzer: t.procedure
    .input(
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the analyzer to create.' }),
        type: z
          .enum(['ACCOUNT', 'ORGANIZATION'])
          .meta({
            description:
              'The type of analyzer to create. Only ACCOUNT and ORGANIZATION analyzers are supported. You can create only one analyzer per account per Region. You can create up to 5 analyzers per organization per Region.',
          }),
        archiveRules: z
          .array(InlineArchiveRuleSchema)
          .meta({
            description:
              'Specifies the archive rules to add for the analyzer. Archive rules automatically archive findings that meet the criteria you define for the rule.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'The tags to apply to the analyzer.' })
          .exactOptional(),
        clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
      }),
    )
    .output(CreateAnalyzerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyzerAnalyzerNameArchiveRule: t.procedure
    .input(
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().exactOptional(),
      }),
    )
    .output(ListArchiveRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyzerAnalyzerNameArchiveRule: t.procedure
    .input(
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
        ruleName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the rule to create.' }),
        filter: z
          .record(z.string(), CriterionSchema)
          .meta({ description: 'The criteria for the rule.' }),
        clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyzerAnalyzerName: t.procedure
    .input(
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
      }),
    )
    .output(GetAnalyzerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalyzerAnalyzerName: t.procedure
    .input(
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
        clientToken: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyzerAnalyzerNameArchiveRuleRuleName: t.procedure
    .input(
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
        ruleName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
      }),
    )
    .output(GetArchiveRuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyzerAnalyzerNameArchiveRuleRuleName: t.procedure
    .input(
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
        ruleName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
        filter: z
          .record(z.string(), CriterionSchema)
          .meta({
            description:
              'A filter to match for the rules to update. Only rules that match the filter are updated.',
          }),
        clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalyzerAnalyzerNameArchiveRuleRuleName: t.procedure
    .input(
      z.object({
        analyzerName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
        ruleName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255),
        clientToken: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
