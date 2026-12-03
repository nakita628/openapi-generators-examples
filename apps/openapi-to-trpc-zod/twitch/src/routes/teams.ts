import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetChannelTeamsResponseSchema, GetTeamsResponseSchema } from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeamsChannel: t.procedure
    .input(z.object({ broadcaster_id: z.string() }))
    .output(GetChannelTeamsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeams: t.procedure
    .input(z.object({ name: z.string().exactOptional(), id: z.string().exactOptional() }))
    .output(GetTeamsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
