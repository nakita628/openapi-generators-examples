import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProjectUsersSchema } from '../components'

const t = initTRPC.create()

export const ProjectsUsersRouter = t.router({
  getProjectsUsers: t.procedure
    .input(
      v.object({
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 1), v.metadata({ examples: [1] })),
        pageSize: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 50),
          v.metadata({ examples: [100] }),
        ),
      }),
    )
    .output(ProjectUsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
