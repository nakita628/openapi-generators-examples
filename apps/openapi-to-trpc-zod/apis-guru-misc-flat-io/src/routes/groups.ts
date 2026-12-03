import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GroupDetailsSchema, ScoreDetailsSchema, UserPublicSchema } from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroupsGroup: t.procedure
    .input(z.object({ group: z.string() }))
    .output(GroupDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupScores: t.procedure
    .input(z.object({ group: z.string(), parent: z.string().exactOptional() }))
    .output(z.array(ScoreDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupUsers: t.procedure
    .input(
      z.object({
        group: z.string(),
        source: z.enum(['googleClassroom', 'microsoftGraph', 'clever']).exactOptional(),
      }),
    )
    .output(z.array(UserPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
