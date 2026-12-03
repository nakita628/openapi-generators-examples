import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        'page[limit]': z.int().min(1).max(1000).exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(LokiLabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsLokiValues: t.procedure
    .input(
      z.object({
        'page[limit]': z.int().min(1).max(1000).exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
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
