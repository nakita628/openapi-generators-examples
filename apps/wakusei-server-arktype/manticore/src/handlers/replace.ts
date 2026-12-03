import { os } from '@orpc/server'
import { InsertDocumentRequestSchema, SuccessResponseSchema } from '../components'

export const postReplace = os
  .route({
    method: 'POST',
    path: '/replace',
    tags: ['Index'],
    summary: 'Replace new document in a table',
    description:
      "Replace an existing document. Input has same format as `insert` operation.\nResponds with an object in format:\n\n  ```\n  {'table':'products','id':1,'created':false,'result':'updated','status':200}\n  ```\n",
  })
  .input(InsertDocumentRequestSchema)
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
