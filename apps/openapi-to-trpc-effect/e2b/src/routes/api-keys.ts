import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreatedTeamAPIKeySchema, NewTeamAPIKeySchema, TeamAPIKeySchema } from '../components'

const t = initTRPC.create()

export const apiKeysRouter = t.router({
  getApiKeys: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamAPIKeySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeys: t.procedure
    .input(Schema.toStandardSchemaV1(NewTeamAPIKeySchema))
    .output(Schema.toStandardSchemaV1(CreatedTeamAPIKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeysApiKeyID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiKeyID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiKeysApiKeyID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKeyID: Schema.String,
          name: Schema.String.annotate({ description: 'New name for the API key' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
