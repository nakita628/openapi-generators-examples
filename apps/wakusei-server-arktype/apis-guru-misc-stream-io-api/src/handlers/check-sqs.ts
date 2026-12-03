import { os } from '@orpc/server'
import { CheckSQSRequestSchema, CheckSQSResponseSchema } from '../components'

export const postCheckSqs = os
  .route({
    method: 'POST',
    path: '/check_sqs',
    tags: ['Settings', 'Testing'],
    summary: 'Check SQS',
    description: 'Validates Amazon SQS credentials',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(CheckSQSRequestSchema)
  .output(CheckSQSResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
