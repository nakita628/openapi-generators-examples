import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DriveSchema } from '../components'

const t = initTRPC.create()

export const drivesRouter = t.router({
  getDrives: t.procedure
    .input(
      z.object({
        seasonType: z.string().default('regular').exactOptional(),
        year: z.int().min(2001),
        week: z.int().min(1).max(16).exactOptional(),
        team: z.string().exactOptional(),
        offense: z.string().exactOptional(),
        defense: z.string().exactOptional(),
        conference: z.string().exactOptional(),
        offenseConference: z.string().exactOptional(),
        defenseConference: z.string().exactOptional(),
        classification: z.string().exactOptional(),
      }),
    )
    .output(z.array(DriveSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
