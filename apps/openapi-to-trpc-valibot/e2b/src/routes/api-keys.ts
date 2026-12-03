import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreatedTeamAPIKeySchema, NewTeamAPIKeySchema, TeamAPIKeySchema } from '../components'

const t = initTRPC.create()

export const apiKeysRouter = t.router({
  getApiKeys: t.procedure.output(v.array(TeamAPIKeySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiKeys: t.procedure
    .input(NewTeamAPIKeySchema)
    .output(CreatedTeamAPIKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeysApiKeyID: t.procedure.input(v.object({ apiKeyID: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiKeysApiKeyID: t.procedure
    .input(
      v.object({
        apiKeyID: v.string(),
        name: v.pipe(v.string(), v.description('New name for the API key')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
