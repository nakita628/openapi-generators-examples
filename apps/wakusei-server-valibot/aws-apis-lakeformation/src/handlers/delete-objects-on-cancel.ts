import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteObjectsOnCancelResponseSchema, VirtualObjectSchema } from '../components'

export const postDeleteObjectsOnCancel = os
  .route({
    method: 'POST',
    path: '/DeleteObjectsOnCancel',
    description:
      '<p>For a specific governed table, provides a list of Amazon S3 objects that will be written during the current transaction and that can be automatically deleted if the transaction is canceled. Without this call, no Amazon S3 objects are automatically deleted when a transaction cancels. </p> <p> The Glue ETL library function <code>write_dynamic_frame.from_catalog()</code> includes an option to automatically call <code>DeleteObjectsOnCancel</code> before writes. For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/transactions-data-operations.html#rolling-back-writes">Rolling Back Amazon S3 Writes</a>. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CatalogId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The Glue data catalog that contains the governed table. Defaults to the current account ID.',
          ),
        ),
      ),
      DatabaseName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The database that contains the governed table.'),
      ),
      TableName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The name of the governed table.'),
      ),
      TransactionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[\p{L}\p{N}\p{P}]*/u),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description('ID of the transaction that the writes occur in.'),
      ),
      Objects: v.pipe(
        v.pipe(v.array(VirtualObjectSchema), v.minLength(1), v.maxLength(100)),
        v.description(
          'A list of VirtualObject structures, which indicates the Amazon S3 objects to be deleted if the transaction cancels.',
        ),
      ),
    }),
  )
  .output(DeleteObjectsOnCancelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
