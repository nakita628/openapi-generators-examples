import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
