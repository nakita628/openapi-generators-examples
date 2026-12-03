import { os } from '@orpc/server'
import * as z from 'zod'
import { ApiResponseListPublishedWrittenQuestionSchema } from '../components'

export const getOralquestionsList = os
  .route({
    method: 'GET',
    path: '/oralquestions/list',
    tags: ['Oral Questions'],
    summary: 'Returns a list of oral questions',
    description: 'A list of oral questions meeting the specified criteria.',
  })
  .input(
    z.object({
      'parameters.answeringDateStart': z.iso.datetime({ offset: true }).exactOptional(),
      'parameters.answeringDateEnd': z.iso.datetime({ offset: true }).exactOptional(),
      'parameters.questionType': z.enum(['Substantive', 'Topical']).exactOptional(),
      'parameters.oralQuestionTimeId': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      'parameters.askingMemberIds': z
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
      'parameters.uINs': z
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
