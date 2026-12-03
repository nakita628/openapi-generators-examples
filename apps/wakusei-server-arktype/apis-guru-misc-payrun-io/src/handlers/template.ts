import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTemplateDtoDataType = os
  .route({
    method: 'GET',
    path: '/Template/{DtoDataType}',
    tags: ['Templates'],
    summary: 'Get the object template',
    description: 'Returns a template instance of the specified data type',
    successDescription: 'The data type template',
  })
  .input(type({ DtoDataType: type('string') }))
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
