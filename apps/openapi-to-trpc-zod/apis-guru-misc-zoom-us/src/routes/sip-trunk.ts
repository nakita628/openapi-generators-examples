import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const sipTrunkRouter = t.router({
  getSipTrunkNumbers: t.procedure
    .output(
      z.object({
        phone_numbers: z
          .array(
            z.object({
              country: z.string().meta({ description: 'Country ID (example: US)' }).exactOptional(),
              number: z.string().meta({ description: 'Phone number' }).exactOptional(),
            }),
          )
          .exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'Total number of records returned.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
