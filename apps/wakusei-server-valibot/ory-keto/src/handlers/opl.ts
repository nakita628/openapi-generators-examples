import { os } from '@orpc/server'
import { CheckOplSyntaxResultSchema } from '../components'

export const postOplSyntaxCheck = os
  .route({
    method: 'POST',
    path: '/opl/syntax/check',
    tags: ['relationship'],
    summary: 'Check the syntax of an OPL file',
    description: 'The OPL file is expected in the body of the request.',
    successDescription: 'checkOplSyntaxResult',
  })
  .output(CheckOplSyntaxResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
