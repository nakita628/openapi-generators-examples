import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  LokiLabelsResponseSchema,
  LokiQueryResponseSchema,
  LokiQuerySchema,
  LokiValuesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogsLokiLabels: t.procedure
    .input(
      v.partial(
        v.object({
          'page[limit]': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          'page[cursor]': v.string(),
          sort: v.string(),
        }),
      ),
    )
    .output(LokiLabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsLokiValues: t.procedure
    .input(
      v.partial(
        v.object({
          'page[limit]': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          'page[cursor]': v.string(),
          sort: v.string(),
        }),
      ),
    )
    .output(LokiValuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLogsLokiQuery: t.procedure
    .input(LokiQuerySchema)
    .output(LokiQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
