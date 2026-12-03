import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      suiteDefinitionId: v.optional(v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36))),
      suiteDefinitionVersion: v.optional(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(255)),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
      ),
      nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(2000))),
    }),
  )
  .output(ListSuiteRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
