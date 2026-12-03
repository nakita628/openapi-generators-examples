import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetChannelTeamsResponseSchema, GetTeamsResponseSchema } from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeamsChannel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetChannelTeamsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTeamsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
