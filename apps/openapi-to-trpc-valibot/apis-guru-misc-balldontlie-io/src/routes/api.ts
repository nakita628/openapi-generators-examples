import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Games: t.procedure
    .input(
      v.partial(
        v.object({
          'seasons[]': v.pipe(v.string(), v.metadata({ examples: ['2018'] })),
          'team_ids[]': v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Games32881: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Players: t.procedure
    .input(
      v.partial(v.object({ search: v.pipe(v.string(), v.metadata({ examples: ['lebron'] })) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Players237: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Stats: t.procedure
    .input(
      v.partial(
        v.object({
          'season[]': v.pipe(v.string(), v.metadata({ examples: ['2018'] })),
          'player_ids[]': v.pipe(v.string(), v.metadata({ examples: ['237'] })),
        }),
      ),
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
