import { os } from '@orpc/server'
import * as v from 'valibot'
import { LabelTemplateSchema } from '../components'

export const getLabelTemplates = os
  .route({
    method: 'GET',
    path: '/label/templates',
    tags: ['miscellaneous'],
    summary: 'Returns a list of all label templates',
    successDescription: 'LabelTemplateList',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLabelTemplatesName = os
  .route({
    method: 'GET',
    path: '/label/templates/{name}',
    tags: ['miscellaneous'],
    summary: 'Returns all labels in a template',
    successDescription: 'LabelTemplateInfo',
  })
  .input(v.object({ name: v.string() }))
  .output(v.array(LabelTemplateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
