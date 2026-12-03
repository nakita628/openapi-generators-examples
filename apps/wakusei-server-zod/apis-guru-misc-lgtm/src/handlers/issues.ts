import { os } from '@orpc/server'
import * as z from 'zod'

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
  .input(z.object({ 'project-id': z.coerce.bigint().pipe(z.int64()), 'alert-key': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
