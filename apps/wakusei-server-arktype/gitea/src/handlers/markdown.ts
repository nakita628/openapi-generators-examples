import { os } from '@orpc/server'
import { type } from 'arktype'
import { MarkdownOptionSchema } from '../components'

export const postMarkdown = os
  .route({
    method: 'POST',
    path: '/markdown',
    tags: ['miscellaneous'],
    summary: 'Render a markdown document as HTML',
    successDescription: 'MarkdownRender is a rendered markdown document',
  })
  .input(MarkdownOptionSchema)
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarkdownRaw = os
  .route({
    method: 'POST',
    path: '/markdown/raw',
    tags: ['miscellaneous'],
    summary: 'Render raw markdown as HTML',
    successDescription: 'MarkdownRender is a rendered markdown document',
  })
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
