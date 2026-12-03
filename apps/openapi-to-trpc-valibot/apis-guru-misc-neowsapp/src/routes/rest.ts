import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(v.object({ start_date: v.string(), end_date: v.string(), detailed: v.boolean() })),
    )
    .output(NearEarthObjectListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1FeedToday: t.procedure
    .input(v.partial(v.object({ detailed: v.boolean() })))
    .output(NearEarthObjectListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1NeoBrowse: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
      }),
    )
    .output(NearEarthObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1NeoSentry: t.procedure
    .input(
      v.object({
        is_active: v.optional(v.boolean(), true),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          50,
        ),
      }),
    )
    .output(SentryObjectPagingDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1NeoSentryAsteroidId: t.procedure
    .input(v.object({ asteroid_id: v.string() }))
    .output(SentryImpactRiskObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1NeoAsteroidId: t.procedure
    .input(v.object({ asteroid_id: v.string() }))
    .output(NearEarthObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1Stats: t.procedure.output(StatisticsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
