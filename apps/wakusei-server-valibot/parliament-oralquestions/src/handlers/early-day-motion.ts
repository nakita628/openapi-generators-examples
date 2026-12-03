import { os } from '@orpc/server'
import * as v from 'valibot'
import { ApiResponseListPublishedWrittenQuestionSchema } from '../components'

export const getEarlyDayMotionId = os
  .route({
    method: 'GET',
    path: '/EarlyDayMotion/{id}',
    tags: ['Early Day Motions'],
    summary: 'Returns a single Early Day Motion by ID',
    description: 'Get a single Early Day Motion which has the ID specified.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ApiResponseListPublishedWrittenQuestionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
