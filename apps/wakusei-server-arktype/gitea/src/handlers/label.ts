import { os } from '@orpc/server'
import { type } from 'arktype'
import { LabelTemplateSchema } from '../components'

export const getLabelTemplates = os
  .route({
    method: 'GET',
    path: '/label/templates',
    tags: ['miscellaneous'],
    summary: 'Returns a list of all label templates',
    successDescription: 'LabelTemplateList',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLabelTemplatesName = os
  .route({
    method: 'GET',
    path: '/label/templates/{name}',
    tags: ['miscellaneous'],
    summary: 'Returns all labels in a template',
    successDescription: 'LabelTemplateInfo',
  })
  .input(type({ name: type('string') }))
  .output(type(LabelTemplateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
