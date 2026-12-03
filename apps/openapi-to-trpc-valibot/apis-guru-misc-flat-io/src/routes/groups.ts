import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GroupDetailsSchema, ScoreDetailsSchema, UserPublicSchema } from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroupsGroup: t.procedure
    .input(v.object({ group: v.string() }))
    .output(GroupDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupScores: t.procedure
    .input(v.object({ group: v.string(), parent: v.optional(v.string()) }))
    .output(v.array(ScoreDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupUsers: t.procedure
    .input(
      v.object({
        group: v.string(),
        source: v.optional(v.picklist(['googleClassroom', 'microsoftGraph', 'clever'])),
      }),
    )
    .output(v.array(UserPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
