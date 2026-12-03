import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProjectUsersSchema } from '../components'

const t = initTRPC.create()

export const ProjectsUsersRouter = t.router({
  getProjectsUsers: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .int()
          .min(1)
          .max(500)
          .default(50)
          .meta({ examples: [100] })
          .exactOptional(),
      }),
    )
    .output(ProjectUsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
