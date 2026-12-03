import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JsonLdContextSchema } from '../components'

const t = initTRPC.create()

export const iconsRouter = t.router({
  getIconsSetTimeOfDayFirst: t.procedure
    .input(
      z.object({
        set: z.string(),
        timeOfDay: z.string(),
        first: z.string(),
        size: z
          .union([z.enum(['small', 'medium', 'large']), z.int().min(10).max(500)])
          .exactOptional(),
        fontsize: z.int().min(2).max(24).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIconsSetTimeOfDayFirstSecond: t.procedure
    .input(
      z.object({
        set: z.string(),
        timeOfDay: z.string(),
        first: z.string(),
        second: z.string(),
        size: z
          .union([z.enum(['small', 'medium', 'large']), z.int().min(10).max(500)])
          .exactOptional(),
        fontsize: z.int().min(2).max(24).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIcons: t.procedure
    .output(
      z.strictObject({
        '@context': JsonLdContextSchema.exactOptional(),
        icons: z.record(z.string(), z.strictObject({ description: z.string() })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
