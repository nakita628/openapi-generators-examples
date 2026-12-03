import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OkSchema, TeamUpdatesOfTeamSchema, TeamUpdatesSchema } from '../components'

const t = initTRPC.create()

export const teamRouter = t.router({
  postTeamTeamIdJoin: t.procedure
    .input(v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamTeamIdQuit: t.procedure
    .input(v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamUpdates: t.procedure
    .input(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 1), v.metadata({ examples: [1] })),
      }),
    )
    .output(TeamUpdatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamUpdatesTeamId: t.procedure
    .input(
      v.object({
        teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 1), v.metadata({ examples: [1] })),
      }),
    )
    .output(TeamUpdatesOfTeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamTeamIdPmAll: t.procedure
    .input(v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: ['coders'] })) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
