import { initTRPC, TRPCError } from '@trpc/server'
import { ListProjectsRequestSchema, ListProjectsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419ListProjectsRouter = t.router({
  postXAmzTargetCodeStar20170419ListProjects: t.procedure
    .input(ListProjectsRequestSchema)
    .output(ListProjectsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
