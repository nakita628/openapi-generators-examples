import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GroupDetailsSchema, ScoreDetailsSchema, UserPublicSchema } from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroupsGroup: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ group: Schema.String })))
    .output(Schema.toStandardSchemaV1(GroupDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupScores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ group: Schema.String, parent: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScoreDetailsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group: Schema.String,
          source: Schema.optionalKey(
            Schema.Literals(['googleClassroom', 'microsoftGraph', 'clever']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserPublicSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
