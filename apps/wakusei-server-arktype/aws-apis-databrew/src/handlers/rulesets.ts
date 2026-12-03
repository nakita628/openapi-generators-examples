import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'targetArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      Name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The name of the ruleset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
        ),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the ruleset.'),
      TargetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with.',
        ),
      Rules: type(type(RuleSchema).array())
        .and(type('unknown[] >= 1'))
        .describe(
          'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
        ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'Metadata tags to apply to the ruleset.',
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
  .input(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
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
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The description of the ruleset.'),
      Rules: type(type(RuleSchema).array())
        .and(type('unknown[] >= 1'))
        .describe(
          'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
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
  .input(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(DeleteRulesetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
