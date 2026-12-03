import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const channelRouter = t.router({
  getChannel: t.procedure
    .input(
      z.object({
        platformId: z.string().default('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3').exactOptional(),
        regionId: z.string().default('afa4f624-da9b-54ce-b514-570345dbbdce').exactOptional(),
        aliases: z.boolean().default(true).exactOptional(),
        date: z.string().regex(/date/).default('2018-09-15').exactOptional(),
        scheduleStart: z
          .string()
          .regex(/date-time/)
          .default('2015-05-05T00:00:00')
          .exactOptional(),
        scheduleEnd: z
          .string()
          .regex(/date-time/)
          .default('2015-05-06T00:00:00')
          .exactOptional(),
        scheduleUpdatedSince: z
          .string()
          .regex(/date-time/)
          .default('2015-05-05T00:00:00')
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelChannelId: t.procedure
    .input(z.object({ channelId: z.string(), aliases: z.boolean().default(true).exactOptional() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
