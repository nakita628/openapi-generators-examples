import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure
    .output(
      z.object({
        avatar_url: z.string().meta({ description: "URL to the user's avatar on the VCS" }),
        id: z.uuid().meta({ description: 'The unique ID of the user.' }),
        login: z.string().meta({ description: 'The login information for the user on the VCS.' }),
        name: z.string().meta({ description: 'The name of the user.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeCollaborations: t.procedure
    .output(
      z.array(
        z.object({
          id: z.uuid().meta({ description: 'The UUID of the organization' }),
          'vcs-type': z.string().meta({ description: 'The VCS provider' }),
          name: z.string().meta({ description: 'The name of the organization' }),
          avatar_url: z.string().meta({ description: "URL to the user's avatar on the VCS" }),
          slug: z.string().meta({ description: 'The slug of the organization' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
