import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
