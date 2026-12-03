import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      max_results: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      next_token: z
        .string()
        .regex(/^[A-Za-z-0-9+\/=]+$/)
        .min(4)
        .max(1024)
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListJournalS3ExportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
