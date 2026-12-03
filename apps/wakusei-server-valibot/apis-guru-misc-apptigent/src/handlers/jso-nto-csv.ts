import { os } from '@orpc/server'
import { InputJsonConversionCSVSchema, OutputStringSchema } from '../components'

export const postJSONtoCSV = os
  .route({
    method: 'POST',
    path: '/JSONtoCSV',
    tags: ['Data'],
    summary: 'Data - JSON to CSV',
    description: 'Convert a JSON array to CSV string',
  })
  .input(InputJsonConversionCSVSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
