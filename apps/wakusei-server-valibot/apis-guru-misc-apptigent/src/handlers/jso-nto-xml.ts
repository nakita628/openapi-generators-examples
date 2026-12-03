import { os } from '@orpc/server'
import { InputJsonConversionXMLSchema, OutputStringSchema } from '../components'

export const postJSONtoXML = os
  .route({
    method: 'POST',
    path: '/JSONtoXML',
    tags: ['Data'],
    summary: 'Data - JSON to XML',
    description: 'Convert a JSON object to an XML string',
  })
  .input(InputJsonConversionXMLSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
