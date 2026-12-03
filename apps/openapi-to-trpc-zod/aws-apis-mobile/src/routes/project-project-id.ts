import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeProjectResultSchema } from '../components'

const t = initTRPC.create()

export const projectProjectIdRouter = t.router({
  getProjectProjectId: t.procedure
    .input(
      z.object({
        projectId: z.string().meta({ description: ' Unique project identifier. ' }),
        syncFromResources: z.boolean().exactOptional(),
      }),
    )
    .output(DescribeProjectResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
