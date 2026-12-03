import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(ApiResponseListPublishedWrittenQuestionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
