import { os } from '@orpc/server'
import { InputDataQuerySchema, OutputStringSchema } from '../components'

export const postQueryJSON = os
  .route({
    method: 'POST',
    path: '/QueryJSON',
    tags: ['Data'],
    summary: 'Data - Query JSON',
    description: 'Query a JSON object using a JSONPath expression',
  })
  .input(InputDataQuerySchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
