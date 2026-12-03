import { os } from '@orpc/server'
import * as v from 'valibot'

export const getTemplateDtoDataType = os
  .route({
    method: 'GET',
    path: '/Template/{DtoDataType}',
    tags: ['Templates'],
    summary: 'Get the object template',
    description: 'Returns a template instance of the specified data type',
    successDescription: 'The data type template',
  })
  .input(v.object({ DtoDataType: v.string() }))
  .output(v.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
