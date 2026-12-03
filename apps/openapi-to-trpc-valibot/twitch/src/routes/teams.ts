import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetChannelTeamsResponseSchema, GetTeamsResponseSchema } from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeamsChannel: t.procedure
    .input(v.object({ broadcaster_id: v.string() }))
    .output(GetChannelTeamsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeams: t.procedure
    .input(v.partial(v.object({ name: v.string(), id: v.string() })))
    .output(GetTeamsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
