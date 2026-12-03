import { os } from '@orpc/server'
import { InputXmlConversionJSONSchema, OutputStringSchema } from '../components'

export const postXMLtoJSON = os
  .route({
    method: 'POST',
    path: '/XMLtoJSON',
    tags: ['Data'],
    summary: 'Data - XML to JSON',
    description: 'Convert an XML string to a JSON object',
  })
  .input(InputXmlConversionJSONSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
