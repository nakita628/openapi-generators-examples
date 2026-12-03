import { os } from '@orpc/server'
import * as v from 'valibot'
import { JudgeSchema } from '../components'

export const getJudgeJudgeId = os
  .route({
    method: 'GET',
    path: '/judge/{judgeId}',
    tags: ['Case Docket API'],
    summary: 'Gets details for a requested Judge ID.',
    description: 'Retrieve the judge with the specified judgeId value.',
    successDescription: 'The request is recieved.',
  })
  .input(
    v.object({
      judgeId: v.pipe(
        v.pipe(v.string(), v.codePoints(18)),
        v.metadata({ examples: ['JUDGgue04d2894de7a'] }),
      ),
    }),
  )
  .output(JudgeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
