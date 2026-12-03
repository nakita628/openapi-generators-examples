import { os } from '@orpc/server'
import { type } from 'arktype'
import { MarkupOptionSchema } from '../components'

export const postMarkup = os
  .route({
    method: 'POST',
    path: '/markup',
    tags: ['miscellaneous'],
    summary: 'Render a markup document as HTML',
    successDescription: 'MarkupRender is a rendered markup document',
  })
  .input(MarkupOptionSchema)
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
