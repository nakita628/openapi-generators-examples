import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateDataEventRequestSchema,
  CreateDataEventSummariesRequestSchema,
  DataEventListSchema,
  DataEventSummarySchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      z.object({
        filter: z.xor([
          z.strictObject({ user_id: z.string() }),
          z.strictObject({ intercom_user_id: z.string() }),
          z.strictObject({ email: z.string() }),
          z.strictObject({ anonymous_id: z.string() }),
        ]),
        type: z.enum(['user', 'lead']),
        per_page: z.int().exactOptional(),
        since: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        before: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        summary: z.boolean().exactOptional(),
      }),
    )
    .output(z.xor([DataEventListSchema, DataEventSummarySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents: t.procedure.input(CreateDataEventRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEventsSummaries: t.procedure.input(CreateDataEventSummariesRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
