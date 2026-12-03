import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OkSchema, TeamUpdatesOfTeamSchema, TeamUpdatesSchema } from '../components'

const t = initTRPC.create()

export const teamRouter = t.router({
  postTeamTeamIdJoin: t.procedure
    .input(z.object({ teamId: z.string().meta({ examples: ['coders'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamTeamIdQuit: t.procedure
    .input(z.object({ teamId: z.string().meta({ examples: ['coders'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamUpdates: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(TeamUpdatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamUpdatesTeamId: t.procedure
    .input(
      z.object({
        teamId: z.string().meta({ examples: ['coders'] }),
        page: z
          .int()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(TeamUpdatesOfTeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamTeamIdPmAll: t.procedure
    .input(z.object({ teamId: z.string().meta({ examples: ['coders'] }) }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
