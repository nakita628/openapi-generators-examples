import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RecordSchema } from '../components'

const t = initTRPC.create()

export const recordsRouter = t.router({
  getRecordsRecordIdFormat: t.procedure
    .input(
      z.object({
        record_id: z.int(),
        format: z.enum(['json', 'xml']),
        fields: z.string().exactOptional(),
      }),
    )
    .output(RecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecordsRecordIdMoreLikeThisFormat: t.procedure
    .input(
      z.object({
        record_id: z.int(),
        format: z.enum(['json', 'xml']),
        fields: z.string().exactOptional(),
        mlt_fields: z.string().exactOptional(),
        filtering: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .int()
          .meta({ description: 'Current page.', examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({
            description: 'Requested amount of records shown per page of results.',
            examples: [5],
          })
          .exactOptional(),
        records: z.array(RecordSchema).exactOptional(),
        request_url: z
          .string()
          .meta({
            description: 'The URL of current page of results.',
            examples: [
              'https://api.digitalnz.org/records/35806021/more_like_this.json?mlt_fields=title,description&page=1&fields=title,description,subject,display_collection,category&and[category]=Images',
            ],
          })
          .exactOptional(),
        result_count: z
          .int()
          .meta({ description: 'Total number of matching search results.', examples: [1907] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
