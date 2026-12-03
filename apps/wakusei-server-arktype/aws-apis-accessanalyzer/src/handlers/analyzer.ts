import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getAnalyzer = os
  .route({
    method: 'GET',
    path: '/analyzer',
    description: 'Retrieves a list of analyzers.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?': type("'ACCOUNT' | 'ORGANIZATION'"),
    }),
  )
  .output(ListAnalyzersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAnalyzer = os
  .route({
    method: 'PUT',
    path: '/analyzer',
    description: 'Creates an analyzer for your account.',
    successDescription: 'Success',
  })
  .input(
    type({
      analyzerName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the analyzer to create.'),
      type: type("'ACCOUNT' | 'ORGANIZATION'").describe(
        'The type of analyzer to create. Only ACCOUNT and ORGANIZATION analyzers are supported. You can create only one analyzer per account per Region. You can create up to 5 analyzers per organization per Region.',
      ),
      'archiveRules?': type(InlineArchiveRuleSchema)
        .array()
        .describe(
          'Specifies the archive rules to add for the analyzer. Archive rules automatically archive findings that meet the criteria you define for the rule.',
        ),
      'tags?': type({ '[string]': StringSchema }).describe('The tags to apply to the analyzer.'),
      'clientToken?': type('string').describe('A client token.'),
    }),
  )
  .output(CreateAnalyzerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyzerAnalyzerNameArchiveRule = os
  .route({
    method: 'GET',
    path: '/analyzer/{analyzerName}/archive-rule',
    description: 'Retrieves a list of archive rules created for the specified analyzer.',
    successDescription: 'Success',
  })
  .input(
    type({
      analyzerName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'nextToken?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ListArchiveRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAnalyzerAnalyzerNameArchiveRule = os
  .route({
    method: 'PUT',
    path: '/analyzer/{analyzerName}/archive-rule',
    description:
      '<p>Creates an archive rule for the specified analyzer. Archive rules automatically archive new findings that meet the criteria you define when you create the rule.</p> <p>To learn about filter keys that you can use to create an archive rule, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-reference-filter-keys.html">IAM Access Analyzer filter keys</a> in the <b>IAM User Guide</b>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      analyzerName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      ruleName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the rule to create.'),
      filter: type({ '[string]': CriterionSchema }).describe('The criteria for the rule.'),
      'clientToken?': type('string').describe('A client token.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyzerAnalyzerName = os
  .route({
    method: 'GET',
    path: '/analyzer/{analyzerName}',
    description: 'Retrieves information about the specified analyzer.',
    successDescription: 'Success',
  })
  .input(
    type({
      analyzerName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(GetAnalyzerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAnalyzerAnalyzerName = os
  .route({
    method: 'DELETE',
    path: '/analyzer/{analyzerName}',
    description:
      'Deletes the specified analyzer. When you delete an analyzer, IAM Access Analyzer is disabled for the account or organization in the current or specific Region. All findings that were generated by the analyzer are deleted. You cannot undo this action.',
    successDescription: 'Success',
  })
  .input(
    type({
      analyzerName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'clientToken?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnalyzerAnalyzerNameArchiveRuleRuleName = os
  .route({
    method: 'GET',
    path: '/analyzer/{analyzerName}/archive-rule/{ruleName}',
    description:
      '<p>Retrieves information about an archive rule.</p> <p>To learn about filter keys that you can use to create an archive rule, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-reference-filter-keys.html">IAM Access Analyzer filter keys</a> in the <b>IAM User Guide</b>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      analyzerName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      ruleName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(GetArchiveRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAnalyzerAnalyzerNameArchiveRuleRuleName = os
  .route({
    method: 'PUT',
    path: '/analyzer/{analyzerName}/archive-rule/{ruleName}',
    description: 'Updates the criteria and values for the specified archive rule.',
    successDescription: 'Success',
  })
  .input(
    type({
      analyzerName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      ruleName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      filter: type({ '[string]': CriterionSchema }).describe(
        'A filter to match for the rules to update. Only rules that match the filter are updated.',
      ),
      'clientToken?': type('string').describe('A client token.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAnalyzerAnalyzerNameArchiveRuleRuleName = os
  .route({
    method: 'DELETE',
    path: '/analyzer/{analyzerName}/archive-rule/{ruleName}',
    description: 'Deletes the specified archive rule.',
    successDescription: 'Success',
  })
  .input(
    type({
      analyzerName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      ruleName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'clientToken?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
