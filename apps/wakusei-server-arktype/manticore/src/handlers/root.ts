import { os } from '@orpc/server'
import { type } from 'arktype'
import { DocumentIdSchema, UpdateResponseSchema } from '../components'

export const postTableUpdateId = os
  .route({
    method: 'POST',
    path: '/{table}/_update/{id}',
    tags: ['Index'],
    summary: 'Partially replaces a document in a table',
    description:
      "Partially replaces a document with given id in a table\nResponds with an object of the following format: \n\n  ```\n  {'table':'products','updated':1}\n  ```\n",
    successDescription: 'item updated',
  })
  .input(
    type({
      table: type('string'),
      id: DocumentIdSchema,
      doc: type('unknown').describe(
        'Object containing the new document data to replace the existing one.',
      ),
    }),
  )
  .output(UpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
