import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LawNumberSchema, LawSchema } from '../components'

const t = initTRPC.create()

export const lawRouter = t.router({
  getLawCongress: t.procedure
    .input(
      v.object({
        congress: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(LawSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLawCongressLawType: t.procedure
    .input(
      v.object({
        congress: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        lawType: v.string(),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(LawSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLawCongressLawTypeLawNumber: t.procedure
    .input(
      v.object({
        congress: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        lawType: v.string(),
        lawNumber: v.pipe(v.number(), v.integer()),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(LawNumberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
