import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .output(z.string().meta({ description: 'dummy response', examples: ['OK'] })),
}
