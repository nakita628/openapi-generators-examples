import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DfsSlateSchema,
  PlayerGameProjectionSchema,
  PlayerSchema,
  StartingGoaltendersSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatDfsSlatesByDateDate: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
    .output(z.array(DfsSlateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatInjuredPlayers: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(PlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameProjectionStatsByDateDate: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
    .output(z.array(PlayerGameProjectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameProjectionStatsByPlayerDatePlayerid: t.procedure
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        date: z.string(),
        playerid: z.string(),
      }),
    )
    .output(PlayerGameProjectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatStartingGoaltendersByDateDate: t.procedure
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
    .output(z.array(StartingGoaltendersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
