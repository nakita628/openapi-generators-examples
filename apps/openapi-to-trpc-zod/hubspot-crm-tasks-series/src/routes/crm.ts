import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        taskId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        properties: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PublicTaskSeriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmTaskSeries202609TaskId: t.procedure
    .input(
      z.object({
        taskId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmTaskSeries202609TaskId: t.procedure
    .input(
      z.object({
        taskId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        properties: z
          .record(z.string(), z.string().meta({ examples: [null] }))
          .meta({
            description:
              'A map of additional property names to their values, represented as key-value pairs where both keys and values are strings.',
            examples: [null],
          })
          .exactOptional(),
        series: PublicTaskSeriesSchema.exactOptional(),
      }),
    )
    .output(PublicTaskSeriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
