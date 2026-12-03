import { os } from '@orpc/server'
import * as z from 'zod'
import { LabelTemplateSchema } from '../components'

export const getLabelTemplates = os
  .route({
    method: 'GET',
    path: '/label/templates',
    tags: ['miscellaneous'],
    summary: 'Returns a list of all label templates',
    successDescription: 'LabelTemplateList',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLabelTemplatesName = os
  .route({
    method: 'GET',
    path: '/label/templates/{name}',
    tags: ['miscellaneous'],
    summary: 'Returns all labels in a template',
    successDescription: 'LabelTemplateInfo',
  })
  .input(z.object({ name: z.string() }))
  .output(z.array(LabelTemplateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
