import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      judgeId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
    }),
  )
  .output(JudgeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
