import { os } from '@orpc/server'
import { SupportAskRequestSchema, SupportAskResponseSchema } from '../components'

export const postSupportAsk = os
  .route({
    method: 'POST',
    path: '/support/ask',
    tags: ['Support'],
    summary: 'Ask the Firecrawl support agent',
    description: 'Diagnose Firecrawl job, account, and API usage issues with an AI support agent.',
    successDescription: 'Support agent answer',
  })
  .input(SupportAskRequestSchema)
  .output(SupportAskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
