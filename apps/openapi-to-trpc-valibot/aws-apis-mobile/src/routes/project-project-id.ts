import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeProjectResultSchema } from '../components'

const t = initTRPC.create()

export const projectProjectIdRouter = t.router({
  getProjectProjectId: t.procedure
    .input(
      v.object({
        projectId: v.pipe(v.string(), v.description(' Unique project identifier. ')),
        syncFromResources: v.optional(v.boolean()),
      }),
    )
    .output(DescribeProjectResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
