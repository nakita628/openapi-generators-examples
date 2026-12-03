import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  NearEarthObjectListSchema,
  NearEarthObjectSchema,
  SentryImpactRiskObjectSchema,
  SentryObjectPagingDtoSchema,
  StatisticsSchema,
} from '../components'

const t = initTRPC.create()

export const restRouter = t.router({
  getRestV1Feed: t.procedure
    .input(
      z.object({
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        detailed: z.boolean().exactOptional(),
      }),
    )
    .output(NearEarthObjectListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1FeedToday: t.procedure
    .input(z.object({ detailed: z.boolean().exactOptional() }))
    .output(NearEarthObjectListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1NeoBrowse: t.procedure
    .input(
      z.object({
        page: z.int32().default(0).exactOptional(),
        size: z.int32().default(20).exactOptional(),
      }),
    )
    .output(NearEarthObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1NeoSentry: t.procedure
    .input(
      z.object({
        is_active: z.boolean().default(true).exactOptional(),
        page: z.int32().default(0).exactOptional(),
        size: z.int32().default(50).exactOptional(),
      }),
    )
    .output(SentryObjectPagingDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1NeoSentryAsteroidId: t.procedure
    .input(z.object({ asteroid_id: z.string() }))
    .output(SentryImpactRiskObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1NeoAsteroidId: t.procedure
    .input(z.object({ asteroid_id: z.string() }))
    .output(NearEarthObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1Stats: t.procedure.output(StatisticsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
