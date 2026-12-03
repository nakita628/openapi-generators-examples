import { os } from '@orpc/server'
import { type } from 'arktype'
import { ExudeResponseBeanSchema } from '../components'

export const postExudeTypeData = os
  .route({
    method: 'POST',
    path: '/exude/{type}/data',
    tags: ['exude'],
    summary: 'Filter the stopping words from the provided input data or links',
    successDescription: 'Exude response',
  })
  .input(type({ type: type('string') }))
  .output(ExudeResponseBeanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExudeTypeFile = os
  .route({
    method: 'POST',
    path: '/exude/{type}/file',
    tags: ['exude'],
    summary: 'Filter the stopping words from the provided input file',
    successDescription: 'model response',
  })
  .input(type({ type: type('string') }))
  .output(ExudeResponseBeanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
