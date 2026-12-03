import { os } from '@orpc/server'
import * as z from 'zod'
import { ApiResponseListPublishedWrittenQuestionSchema } from '../components'

export const getOralquestiontimesList = os
  .route({
    method: 'GET',
    path: '/oralquestiontimes/list',
    tags: ['Oral Question Times'],
    summary: 'Returns a list of oral question times',
    description: 'A list of oral question times meeting the specified criteria.',
  })
  .input(
    z.object({
      'parameters.answeringDateStart': z.iso.datetime({ offset: true }).exactOptional(),
      'parameters.answeringDateEnd': z.iso.datetime({ offset: true }).exactOptional(),
      'parameters.deadlineDateStart': z.iso.datetime({ offset: true }).exactOptional(),
      'parameters.deadlineDateEnd': z.iso.datetime({ offset: true }).exactOptional(),
      'parameters.oralQuestionTimeId': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      'parameters.answeringBodyIds': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      'parameters.skip': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      'parameters.take': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(ApiResponseListPublishedWrittenQuestionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
