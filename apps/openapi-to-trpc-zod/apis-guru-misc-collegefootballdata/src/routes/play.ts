import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PlayStatSchema, PlayStatTypeSchema, PlayTypeSchema } from '../components'

const t = initTRPC.create()

export const playRouter = t.router({
  getPlayStatTypes: t.procedure.output(z.array(PlayStatTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlayStats: t.procedure
    .input(
      z.object({
        year: z.int().min(2013).exactOptional(),
        week: z.int().min(1).max(16).exactOptional(),
        team: z.string().exactOptional(),
        gameId: z.int().exactOptional(),
        athleteId: z.int().exactOptional(),
        statTypeId: z.int().exactOptional(),
        seasonType: z.string().exactOptional(),
        conference: z.string().exactOptional(),
      }),
    )
    .output(z.array(PlayStatSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayTypes: t.procedure.output(z.array(PlayTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
