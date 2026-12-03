import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const countryRouter = t.router({
  getCountry: t.procedure
    .input(
      z.object({
        name: z.string(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          confirmed: z.int().exactOptional(),
          country: z.string().exactOptional(),
          critical: z.int().exactOptional(),
          deaths: z.int().exactOptional(),
          lastChange: z.iso.datetime({ offset: true }).exactOptional(),
          lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
          latitude: z.float32().exactOptional(),
          longitude: z.float32().exactOptional(),
          recovered: z.int().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCountryAll: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() }))
    .output(
      z.array(
        z.object({
          confirmed: z.int().exactOptional(),
          country: z.string().exactOptional(),
          critical: z.int().exactOptional(),
          deaths: z.int().exactOptional(),
          lastChange: z.iso.datetime({ offset: true }).exactOptional(),
          lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
          latitude: z.float32().exactOptional(),
          longitude: z.float32().exactOptional(),
          recovered: z.int().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCountryCode: t.procedure
    .input(
      z.object({
        code: z.string(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          confirmed: z.int().exactOptional(),
          country: z.string().exactOptional(),
          critical: z.int().exactOptional(),
          deaths: z.int().exactOptional(),
          lastChange: z.iso.datetime({ offset: true }).exactOptional(),
          lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
          latitude: z.float32().exactOptional(),
          longitude: z.float32().exactOptional(),
          recovered: z.int().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
