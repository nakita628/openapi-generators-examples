import { os } from '@orpc/server'
import { InputCsvConversionJSONSchema, OutputStringSchema } from '../components'

export const postCSVtoJSON = os
  .route({
    method: 'POST',
    path: '/CSVtoJSON',
    tags: ['Data'],
    summary: 'Data - CSV to JSON',
    description: 'Convert a CSV string to a JSON array',
  })
  .input(InputCsvConversionJSONSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
