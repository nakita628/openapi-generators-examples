import { os } from '@orpc/server'
import { InputDataQuerySchema, OutputStringSchema } from '../components'

export const postQueryXML = os
  .route({
    method: 'POST',
    path: '/QueryXML',
    tags: ['Data'],
    summary: 'Data - Query XML',
    description: 'Query an XML string using an XPath expression',
  })
  .input(InputDataQuerySchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
