import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const complianceRouter = t.router({
  getCompliance: t.procedure
    .input(
      z.object({
        precision: z
          .int()
          .default(2)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('getGlobalCompliance').meta({ description: 'The id of the action' }),
        data: z.object({
          globalCompliance: z.object({
            compliance: z
              .number()
              .meta({
                description: 'Global compliance level (`-1` when no policies are defined)',
                examples: [57],
              }),
            complianceDetails: z
              .object({
                error: z
                  .float32()
                  .meta({ examples: [1.32] })
                  .exactOptional(),
                noReport: z
                  .float32()
                  .meta({ examples: [36.18] })
                  .exactOptional(),
                successAlreadyOK: z
                  .float32()
                  .meta({ examples: [48.68] })
                  .exactOptional(),
                successNotApplicable: z
                  .float32()
                  .meta({ examples: [5.92] })
                  .exactOptional(),
                successRepaired: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
                unexpectedMissingComponent: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
                unexpectedUnknownComponent: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
              })
              .exactOptional(),
          }),
        }),
        result: z
          .enum(['success', 'error'])
          .meta({ description: 'Result of the request', examples: ['success'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComplianceNodes: t.procedure
    .input(
      z.object({
        level: z
          .int()
          .default(10)
          .meta({ examples: [4] })
          .exactOptional(),
        precision: z
          .int()
          .default(2)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('getNodesCompliance').meta({ description: 'The id of the action' }),
        data: z.object({
          nodes: z.array(
            z.object({
              compliance: z
                .float32()
                .meta({ description: 'Rule compliance level', examples: [57.43] }),
              complianceDetails: z.object({
                error: z
                  .float32()
                  .meta({ examples: [1.32] })
                  .exactOptional(),
                noReport: z
                  .float32()
                  .meta({ examples: [36.18] })
                  .exactOptional(),
                successAlreadyOK: z
                  .float32()
                  .meta({ examples: [48.68] })
                  .exactOptional(),
                successNotApplicable: z
                  .float32()
                  .meta({ examples: [5.92] })
                  .exactOptional(),
                successRepaired: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
                unexpectedMissingComponent: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
                unexpectedUnknownComponent: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
              }),
              id: z
                .uuid()
                .meta({
                  description: 'id of the node',
                  examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                }),
              mode: z.enum(['full-compliance', 'changes-only', 'reports-disabled']),
            }),
          ),
        }),
        result: z
          .enum(['success', 'error'])
          .meta({ description: 'Result of the request', examples: ['success'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComplianceNodesNodeId: t.procedure
    .input(
      z.object({
        level: z
          .int()
          .default(10)
          .meta({ examples: [4] })
          .exactOptional(),
        precision: z
          .int()
          .default(2)
          .meta({ examples: [0] })
          .exactOptional(),
        nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('getNodeCompliance').meta({ description: 'The id of the action' }),
        data: z.object({
          nodes: z.array(
            z.object({
              compliance: z
                .float32()
                .meta({ description: 'Rule compliance level', examples: [57.43] }),
              complianceDetails: z.object({
                error: z
                  .float32()
                  .meta({ examples: [1.32] })
                  .exactOptional(),
                noReport: z
                  .float32()
                  .meta({ examples: [36.18] })
                  .exactOptional(),
                successAlreadyOK: z
                  .float32()
                  .meta({ examples: [48.68] })
                  .exactOptional(),
                successNotApplicable: z
                  .float32()
                  .meta({ examples: [5.92] })
                  .exactOptional(),
                successRepaired: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
                unexpectedMissingComponent: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
                unexpectedUnknownComponent: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
              }),
              id: z
                .uuid()
                .meta({
                  description: 'id of the node',
                  examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                }),
              mode: z.enum(['full-compliance', 'changes-only', 'reports-disabled']),
            }),
          ),
        }),
        result: z
          .enum(['success', 'error'])
          .meta({ description: 'Result of the request', examples: ['success'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComplianceRules: t.procedure
    .input(
      z.object({
        level: z
          .int()
          .default(10)
          .meta({ examples: [4] })
          .exactOptional(),
        precision: z
          .int()
          .default(2)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('getRulesCompliance').meta({ description: 'The id of the action' }),
        data: z.object({
          rules: z.array(
            z.object({
              compliance: z
                .float32()
                .meta({ description: 'Rule compliance level', examples: [57.43] }),
              complianceDetails: z.object({
                error: z
                  .float32()
                  .meta({ examples: [1.32] })
                  .exactOptional(),
                noReport: z
                  .float32()
                  .meta({ examples: [36.18] })
                  .exactOptional(),
                successAlreadyOK: z
                  .float32()
                  .meta({ examples: [48.68] })
                  .exactOptional(),
                successNotApplicable: z
                  .float32()
                  .meta({ examples: [5.92] })
                  .exactOptional(),
                successRepaired: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
                unexpectedMissingComponent: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
                unexpectedUnknownComponent: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
              }),
              id: z
                .uuid()
                .meta({
                  description: 'id of the rule',
                  examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                }),
              mode: z.enum(['full-compliance', 'changes-only', 'reports-disabled']),
            }),
          ),
        }),
        result: z
          .enum(['success', 'error'])
          .meta({ description: 'Result of the request', examples: ['success'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getComplianceRulesRuleId: t.procedure
    .input(
      z.object({
        level: z
          .int()
          .default(10)
          .meta({ examples: [4] })
          .exactOptional(),
        precision: z
          .int()
          .default(2)
          .meta({ examples: [0] })
          .exactOptional(),
        ruleId: z.uuid().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('getRuleCompliance').meta({ description: 'The id of the action' }),
        data: z.object({
          rules: z.array(
            z.object({
              compliance: z
                .float32()
                .meta({ description: 'Rule compliance level', examples: [57.43] }),
              complianceDetails: z.object({
                error: z
                  .float32()
                  .meta({ examples: [1.32] })
                  .exactOptional(),
                noReport: z
                  .float32()
                  .meta({ examples: [36.18] })
                  .exactOptional(),
                successAlreadyOK: z
                  .float32()
                  .meta({ examples: [48.68] })
                  .exactOptional(),
                successNotApplicable: z
                  .float32()
                  .meta({ examples: [5.92] })
                  .exactOptional(),
                successRepaired: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
                unexpectedMissingComponent: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
                unexpectedUnknownComponent: z
                  .float32()
                  .meta({ examples: [2.63] })
                  .exactOptional(),
              }),
              id: z
                .uuid()
                .meta({
                  description: 'id of the rule',
                  examples: ['f37f4928-fcb5-4acf-a422-d40f123a9670'],
                }),
              mode: z.enum(['full-compliance', 'changes-only', 'reports-disabled']),
            }),
          ),
        }),
        result: z
          .enum(['success', 'error'])
          .meta({ description: 'Result of the request', examples: ['success'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
