import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ExudeResponseBeanSchema } from './components'

export const contract = {
  postExudeTypeData: oc
    .route({
      method: 'POST',
      path: '/exude/{type}/data',
      tags: ['exude'],
      summary: 'Filter the stopping words from the provided input data or links',
      successDescription: 'Exude response',
    })
    .input(z.object({ type: z.string() }))
    .output(ExudeResponseBeanSchema),
  postExudeTypeFile: oc
    .route({
      method: 'POST',
      path: '/exude/{type}/file',
      tags: ['exude'],
      summary: 'Filter the stopping words from the provided input file',
      successDescription: 'model response',
    })
    .input(z.object({ type: z.string() }))
    .output(ExudeResponseBeanSchema),
}
