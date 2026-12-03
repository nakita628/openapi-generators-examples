import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CoachSchema } from '../components'

const t = initTRPC.create()

export const coachesRouter = t.router({
  getCoaches: t.procedure
    .input(
      z.object({
        firstName: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        team: z.string().exactOptional(),
        year: z.int().min(1869).exactOptional(),
        minYear: z.int().min(1869).exactOptional(),
        maxYear: z.int().min(1869).exactOptional(),
      }),
    )
    .output(z.array(CoachSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
