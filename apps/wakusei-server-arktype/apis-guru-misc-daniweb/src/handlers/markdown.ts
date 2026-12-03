import { os } from '@orpc/server'
import { EndpointGetMarkdownEmoticonsSchema, EndpointPostMarkdownSchema } from '../components'

export const postMarkdown = os
  .route({
    method: 'POST',
    path: '/markdown',
    tags: ['markdown'],
    successDescription: 'Valid Response',
  })
  .output(EndpointPostMarkdownSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarkdownEmoticons = os
  .route({
    method: 'GET',
    path: '/markdown/emoticons',
    tags: ['markdown'],
    successDescription: 'Valid Response',
  })
  .output(EndpointGetMarkdownEmoticonsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
