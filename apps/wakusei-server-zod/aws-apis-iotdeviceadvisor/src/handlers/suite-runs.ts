import { os } from '@orpc/server'
import * as z from 'zod'
import { ListSuiteRunsResponseSchema } from '../components'

export const getSuiteRuns = os
  .route({
    method: 'GET',
    path: '/suiteRuns',
    description:
      '<p>Lists runs of the specified Device Advisor test suite. You can list all runs of the test suite, or the runs of a specific version of the test suite.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListSuiteRuns</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      suiteDefinitionId: z.string().min(12).max(36).exactOptional(),
      suiteDefinitionVersion: z.string().min(2).max(255).exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
      nextToken: z.string().max(2000).exactOptional(),
    }),
  )
  .output(ListSuiteRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
