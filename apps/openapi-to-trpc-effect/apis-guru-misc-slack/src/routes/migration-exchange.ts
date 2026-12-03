import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, DefsTeamSchema } from '../components'

const t = initTRPC.create()

export const migrationExchangeRouter = t.router({
  getMigrationExchange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          users: Schema.String,
          team_id: Schema.optionalKey(Schema.String),
          to_old: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enterprise_id: Schema.String,
          invalid_user_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          ok: DefsOkTrueSchema,
          team_id: DefsTeamSchema,
          user_id_map: Schema.optionalKey(Schema.Unknown),
        }).annotate({
          description: 'Schema for successful response from migration.exchange method',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
