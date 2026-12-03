import { os } from '@orpc/server'
import { type } from 'arktype'

export const putArchiveRule = os
  .route({
    method: 'PUT',
    path: '/archive-rule',
    description:
      'Retroactively applies the archive rule to existing findings that meet the archive rule criteria.',
    successDescription: 'Success',
  })
  .input(
    type({
      analyzerArn: type('string')
        .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
        .describe('The Amazon resource name (ARN) of the analyzer.'),
      ruleName: type('string')
        .and(/[A-Za-z][A-Za-z0-9_.-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the rule to apply.'),
      'clientToken?': type('string').describe('A client token.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
