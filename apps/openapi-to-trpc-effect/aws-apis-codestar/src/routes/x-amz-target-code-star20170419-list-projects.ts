import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListProjectsRequestSchema, ListProjectsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419ListProjectsRouter = t.router({
  postXAmzTargetCodeStar20170419ListProjects: t.procedure
    .input(Schema.toStandardSchemaV1(ListProjectsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListProjectsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
