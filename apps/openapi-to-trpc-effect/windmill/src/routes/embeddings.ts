import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { HubScriptKindSchema } from '../components'

const t = initTRPC.create()

export const embeddingsRouter = t.router({
  getEmbeddingsQueryHubScripts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.String,
          kind: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number),
          app: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            ask_id: Schema.Number,
            id: Schema.Number,
            version_id: Schema.Number,
            summary: Schema.String,
            description: Schema.optionalKey(Schema.String),
            app: Schema.String,
            kind: HubScriptKindSchema,
            score: Schema.Number,
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
