import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      CatalogId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The catalog containing the governed table to update. Defaults to the caller’s account ID.',
          ),
        ),
      ),
      DatabaseName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The database containing the governed table to update.'),
      ),
      TableName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The governed table to update.'),
      ),
      TransactionId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\p{L}\p{N}\p{P}]*/u),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The transaction at which to do the write.'),
        ),
      ),
      WriteOperations: v.pipe(
        v.pipe(v.array(WriteOperationSchema), v.minLength(1), v.maxLength(100)),
        v.description(
          'A list of <code>WriteOperation</code> objects that define an object to add to or delete from the manifest for a governed table.',
        ),
      ),
    }),
  )
  .output(UpdateTableObjectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
