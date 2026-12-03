import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MuseumHoursSchema } from '../components'

const t = initTRPC.create()

export const museumHoursRouter = t.router({
  getMuseumHours: t.procedure
    .input(
      z.object({
        startDate: z.iso
          .date()
          .meta({ examples: ['2023-02-23'] })
          .exactOptional(),
        page: z
          .int()
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        limit: z
          .int()
          .max(30)
          .default(10)
          .meta({ examples: [15] })
          .exactOptional(),
      }),
    )
    .output(MuseumHoursSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
