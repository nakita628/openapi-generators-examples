import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RecordSchema } from '../components'

const t = initTRPC.create()

export const recordsRouter = t.router({
  getRecordsRecordIdFormat: t.procedure
    .input(
      v.object({
        record_id: v.pipe(v.number(), v.integer()),
        format: v.picklist(['json', 'xml']),
        fields: v.optional(v.string()),
      }),
    )
    .output(RecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecordsRecordIdMoreLikeThisFormat: t.procedure
    .input(
      v.object({
        record_id: v.pipe(v.number(), v.integer()),
        format: v.picklist(['json', 'xml']),
        fields: v.optional(v.string()),
        mlt_fields: v.optional(v.string()),
        filtering: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Current page.'),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Requested amount of records shown per page of results.'),
            v.metadata({ examples: [5] }),
          ),
          records: v.array(RecordSchema),
          request_url: v.pipe(
            v.string(),
            v.description('The URL of current page of results.'),
            v.metadata({
              examples: [
                'https://api.digitalnz.org/records/35806021/more_like_this.json?mlt_fields=title,description&page=1&fields=title,description,subject,display_collection,category&and[category]=Images',
              ],
            }),
          ),
          result_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of matching search results.'),
            v.metadata({ examples: [1907] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
