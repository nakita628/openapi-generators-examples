import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { CallbackRequestSchema } from './components'

export const contract = {
  postCallback: oc
    .route({
      method: 'POST',
      path: '/callback',
      tags: ['dummy'],
      description: 'This is the dummy endpoint to generate the model classes',
    })
    .input(CallbackRequestSchema)
    .output(v.pipe(v.string(), v.description('dummy response'), v.metadata({ examples: ['OK'] }))),
}
