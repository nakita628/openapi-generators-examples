import { os } from '@orpc/server'
import * as z from 'zod'

export const getTemplateDtoDataType = os
  .route({
    method: 'GET',
    path: '/Template/{DtoDataType}',
    tags: ['Templates'],
    summary: 'Get the object template',
    description: 'Returns a template instance of the specified data type',
    successDescription: 'The data type template',
  })
  .input(z.object({ DtoDataType: z.string() }))
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
