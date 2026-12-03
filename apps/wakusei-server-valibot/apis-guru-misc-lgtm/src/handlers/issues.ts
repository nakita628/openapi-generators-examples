import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      'project-id': v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      'alert-key': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
