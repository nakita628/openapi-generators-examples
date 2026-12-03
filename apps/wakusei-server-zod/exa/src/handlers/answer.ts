import { os } from '@orpc/server'
import { AnswerRequestSchema, AnswerResponseSchema } from '../components'

export const postAnswer = os
  .route({
    method: 'POST',
    path: '/answer',
    summary: 'Answer',
    description:
      'Performs a search based on the query and generates either a direct answer or a detailed summary with citations, depending on the query type.',
  })
  .input(AnswerRequestSchema)
  .output(AnswerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
