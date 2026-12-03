import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PublicTaskSeriesResponseSchema,
  PublicTaskSeriesSchema,
  StartTaskSeriesBodySchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  postCrmTaskSeries202609: t.procedure
    .input(StartTaskSeriesBodySchema)
    .output(PublicTaskSeriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmTaskSeries202609TaskId: t.procedure
    .input(
      v.object({
        taskId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        properties: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(PublicTaskSeriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmTaskSeries202609TaskId: t.procedure
    .input(
      v.object({
        taskId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmTaskSeries202609TaskId: t.procedure
    .input(
      v.object({
        taskId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        properties: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.description(
              'A map of additional property names to their values, represented as key-value pairs where both keys and values are strings.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        series: v.optional(PublicTaskSeriesSchema),
      }),
    )
    .output(PublicTaskSeriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
