import { os } from '@orpc/server'
import { InputCaseConversionSchema, OutputStringSchema } from '../components'

export const postConvertCase = os
  .route({
    method: 'POST',
    path: '/ConvertCase',
    tags: ['Text'],
    summary: 'Text - Convert case',
    description: 'Convert string to upper, lower or title case',
  })
  .input(InputCaseConversionSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
