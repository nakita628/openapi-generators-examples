import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .input(v.object({ type: v.string() }))
    .output(ExudeResponseBeanSchema),
  postExudeTypeFile: oc
    .route({
      method: 'POST',
      path: '/exude/{type}/file',
      tags: ['exude'],
      summary: 'Filter the stopping words from the provided input file',
      successDescription: 'model response',
    })
    .input(v.object({ type: v.string() }))
    .output(ExudeResponseBeanSchema),
}
