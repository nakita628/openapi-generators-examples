import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListSuiteRunsResponseSchema } from '../components'

const t = initTRPC.create()

export const suiteRunsRouter = t.router({
  getSuiteRuns: t.procedure
    .input(
      z.object({
        suiteDefinitionId: z.string().min(12).max(36).exactOptional(),
        suiteDefinitionVersion: z.string().min(2).max(255).exactOptional(),
        maxResults: z.int().min(1).max(50).exactOptional(),
        nextToken: z.string().max(2000).exactOptional(),
      }),
    )
    .output(ListSuiteRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
