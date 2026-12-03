import { os } from '@orpc/server'
import { type } from 'arktype'
import { UpdateTableObjectsResponseSchema, WriteOperationSchema } from '../components'

export const postUpdateTableObjects = os
  .route({
    method: 'POST',
    path: '/UpdateTableObjects',
    description:
      'Updates the manifest of Amazon S3 objects that make up the specified governed table.',
    successDescription: 'Success',
  })
  .input(
    type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The catalog containing the governed table to update. Defaults to the caller’s account ID.',
        ),
      DatabaseName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The database containing the governed table to update.'),
      TableName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The governed table to update.'),
      'TransactionId?': type('string')
        .and(/[\p{L}\p{N}\p{P}]*/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The transaction at which to do the write.'),
      WriteOperations: type(type(WriteOperationSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe(
          'A list of <code>WriteOperation</code> objects that define an object to add to or delete from the manifest for a governed table.',
        ),
    }),
  )
  .output(UpdateTableObjectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
