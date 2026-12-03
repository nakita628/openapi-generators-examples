import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreatedTeamAPIKeySchema, NewTeamAPIKeySchema, TeamAPIKeySchema } from '../components'

const t = initTRPC.create()

export const apiKeysRouter = t.router({
  getApiKeys: t.procedure.output(z.array(TeamAPIKeySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiKeys: t.procedure
    .input(NewTeamAPIKeySchema)
    .output(CreatedTeamAPIKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeysApiKeyID: t.procedure.input(z.object({ apiKeyID: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiKeysApiKeyID: t.procedure
    .input(
      z.object({
        apiKeyID: z.string(),
        name: z.string().meta({ description: 'New name for the API key' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
