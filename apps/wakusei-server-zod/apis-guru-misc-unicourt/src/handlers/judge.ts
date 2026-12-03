import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      judgeId: z
        .string()
        .length(18)
        .meta({ examples: ['JUDGgue04d2894de7a'] }),
    }),
  )
  .output(JudgeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
