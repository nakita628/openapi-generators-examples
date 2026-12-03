import { os } from '@orpc/server'
import { type } from 'arktype'

export const getIssuesProjectIdAlertKey = os
  .route({
    method: 'GET',
    path: '/issues/{project-id}/{alert-key}',
    tags: ['Issues'],
    summary: 'Get detailed alert information for an issue',
    description:
      'Fetch the alert information for an issue in [SARIF](https://lgtm.com/help/lgtm/sarif-results-file) format.\n',
    successDescription: 'Success. Requested data returned.',
  })
  .input(
    type({
      'project-id': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'alert-key': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
