import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JsonLdContextSchema } from '../components'

const t = initTRPC.create()

export const iconsRouter = t.router({
  getIconsSetTimeOfDayFirst: t.procedure
    .input(
      v.object({
        set: v.string(),
        timeOfDay: v.string(),
        first: v.string(),
        size: v.optional(
          v.union([
            v.picklist(['small', 'medium', 'large']),
            v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(500)),
          ]),
        ),
        fontsize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(24))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIconsSetTimeOfDayFirstSecond: t.procedure
    .input(
      v.object({
        set: v.string(),
        timeOfDay: v.string(),
        first: v.string(),
        second: v.string(),
        size: v.optional(
          v.union([
            v.picklist(['small', 'medium', 'large']),
            v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(500)),
          ]),
        ),
        fontsize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(24))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIcons: t.procedure
    .output(
      v.strictObject({
        '@context': v.optional(JsonLdContextSchema),
        icons: v.record(v.string(), v.strictObject({ description: v.string() })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
