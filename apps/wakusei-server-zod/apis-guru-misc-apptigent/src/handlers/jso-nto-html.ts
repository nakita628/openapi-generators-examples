import { os } from '@orpc/server'
import { InputJsonConversionHTMLSchema, OutputStringSchema } from '../components'

export const postJSONtoHTML = os
  .route({
    method: 'POST',
    path: '/JSONtoHTML',
    tags: ['Data'],
    summary: 'Data - JSON to HTML Table',
    description: 'Convert a JSON array to an HTML table',
  })
  .input(InputJsonConversionHTMLSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
