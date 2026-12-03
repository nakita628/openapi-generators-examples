import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListJournalS3ExportsResponseSchema } from '../components'

export const getJournalS3Exports = os
  .route({
    method: 'GET',
    path: '/journal-s3-exports',
    description:
      '<p>Returns an array of journal export job descriptions for all ledgers that are associated with the current Amazon Web Services account and Region.</p> <p>This action returns a maximum of <code>MaxResults</code> items, and is paginated so that you can retrieve all the items by calling <code>ListJournalS3Exports</code> multiple times.</p> <p>This action does not return any expired export jobs. For more information, see <a href="https://docs.aws.amazon.com/qldb/latest/developerguide/export-journal.request.html#export-journal.request.expiration">Export job expiration</a> in the <i>Amazon QLDB Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      max_results: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      next_token: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[A-Za-z-0-9+\/=]+$/),
          v.minCodePoints(4),
          v.maxCodePoints(1024),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListJournalS3ExportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
