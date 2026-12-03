import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          targetArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListRulesetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesets: t.procedure
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The name of the ruleset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('The description of the ruleset.'),
          ),
        ),
        TargetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            'The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with.',
          ),
        ),
        Rules: v.pipe(
          v.pipe(v.array(RuleSchema), v.minLength(1)),
          v.description(
            'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('Metadata tags to apply to the ruleset.'),
          ),
        ),
      }),
    )
    .output(CreateRulesetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRulesetsName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }))
    .output(DescribeRulesetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRulesetsName: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('The description of the ruleset.'),
          ),
        ),
        Rules: v.pipe(
          v.pipe(v.array(RuleSchema), v.minLength(1)),
          v.description(
            'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
          ),
        ),
      }),
    )
    .output(UpdateRulesetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesetsName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }))
    .output(DeleteRulesetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
