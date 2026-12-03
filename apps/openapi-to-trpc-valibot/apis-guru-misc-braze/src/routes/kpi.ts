import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const kpiRouter = t.router({
  getKpiDauDataSeries: t.procedure
    .input(
      v.partial(
        v.object({
          length: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
          ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-06-28T23:59:59-5:00'] })),
          app_id: v.pipe(v.string(), v.metadata({ examples: ['{{app_identifier}}'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKpiMauDataSeries: t.procedure
    .input(
      v.partial(
        v.object({
          length: v.pipe(v.string(), v.metadata({ examples: ['7'] })),
          ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-06-28T23:59:59-05:00'] })),
          app_id: v.pipe(v.string(), v.metadata({ examples: ['{{app_identifier}}'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKpiNewUsersDataSeries: t.procedure
    .input(
      v.partial(
        v.object({
          length: v.pipe(v.string(), v.metadata({ examples: ['14'] })),
          ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-06-28T23:59:59-5:00'] })),
          app_id: v.pipe(v.string(), v.metadata({ examples: ['{{app_identifier}}'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKpiUninstallsDataSeries: t.procedure
    .input(
      v.partial(
        v.object({
          length: v.pipe(v.string(), v.metadata({ examples: ['14'] })),
          ending_at: v.pipe(v.string(), v.metadata({ examples: ['2018-06-28T23:59:59-5:00'] })),
          app_id: v.pipe(v.string(), v.metadata({ examples: ['{{app_identifier}}'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
