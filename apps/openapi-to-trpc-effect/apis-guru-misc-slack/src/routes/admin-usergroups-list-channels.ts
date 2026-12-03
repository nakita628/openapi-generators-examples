import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminUsergroupsListChannelsRouter = t.router({
  getAdminUsergroupsListChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usergroup_id: Schema.String,
          team_id: Schema.optionalKey(Schema.String),
          include_num_members: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
          description:
            'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
