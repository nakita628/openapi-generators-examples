import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Games: t.procedure
    .input(
      z.object({
        'seasons[]': z
          .string()
          .meta({ examples: ['2018'] })
          .exactOptional(),
        'team_ids[]': z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Games32881: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Players: t.procedure
    .input(
      z.object({
        search: z
          .string()
          .meta({ examples: ['lebron'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Players237: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Stats: t.procedure
    .input(
      z.object({
        'season[]': z
          .string()
          .meta({ examples: ['2018'] })
          .exactOptional(),
        'player_ids[]': z
          .string()
          .meta({ examples: ['237'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Teams: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Teams1: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
