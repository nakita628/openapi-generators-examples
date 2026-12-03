import { os } from '@orpc/server'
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

export const getRulesets = os
  .route({
    method: 'GET',
    path: '/rulesets',
    description:
      'List all rulesets available in the current account or rulesets associated with a specific resource (dataset).',
    successDescription: 'Success',
  })
  .input(
    v.object({
      targetArn: v.optional(v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      nextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListRulesetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRulesets = os
  .route({
    method: 'POST',
    path: '/rulesets',
    description:
      'Creates a new ruleset that can be used in a profile job to validate the data quality of a dataset.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRulesetsName = os
  .route({
    method: 'GET',
    path: '/rulesets/{name}',
    description: 'Retrieves detailed information about the ruleset.',
    successDescription: 'Success',
  })
  .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }))
  .output(DescribeRulesetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRulesetsName = os
  .route({
    method: 'PUT',
    path: '/rulesets/{name}',
    description: 'Updates specified ruleset.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRulesetsName = os
  .route({
    method: 'DELETE',
    path: '/rulesets/{name}',
    description: 'Deletes a ruleset.',
    successDescription: 'Success',
  })
  .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }))
  .output(DeleteRulesetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
