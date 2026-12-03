import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateRulesetResponseSchema,
  DeleteRulesetResponseSchema,
  DescribeRulesetResponseSchema,
  ListRulesetsResponseSchema,
  RuleSchema,
  TagValueSchema,
  UpdateRulesetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const rulesetsRouter = t.router({
  getRulesets: t.procedure
    .input(
      z.object({
        targetArn: z.string().min(20).max(2048).exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().min(1).max(2000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListRulesetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesets: t.procedure
    .input(
      z.object({
        Name: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              'The name of the ruleset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          }),
        Description: z
          .string()
          .max(1024)
          .meta({ description: 'The description of the ruleset.' })
          .exactOptional(),
        TargetArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with.',
          }),
        Rules: z
          .array(RuleSchema)
          .min(1)
          .meta({
            description:
              'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Metadata tags to apply to the ruleset.' })
          .exactOptional(),
      }),
    )
    .output(CreateRulesetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRulesetsName: t.procedure
    .input(z.object({ name: z.string().min(1).max(255) }))
    .output(DescribeRulesetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRulesetsName: t.procedure
    .input(
      z.object({
        name: z.string().min(1).max(255),
        Description: z
          .string()
          .max(1024)
          .meta({ description: 'The description of the ruleset.' })
          .exactOptional(),
        Rules: z
          .array(RuleSchema)
          .min(1)
          .meta({
            description:
              'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
          }),
      }),
    )
    .output(UpdateRulesetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesetsName: t.procedure
    .input(z.object({ name: z.string().min(1).max(255) }))
    .output(DeleteRulesetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
