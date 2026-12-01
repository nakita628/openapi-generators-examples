import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .output(type('string').describe('dummy response')),
}
