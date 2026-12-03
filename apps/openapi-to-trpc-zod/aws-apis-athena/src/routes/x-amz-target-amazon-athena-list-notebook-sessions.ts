import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListNotebookSessionsRequestSchema,
  ListNotebookSessionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListNotebookSessionsRouter = t.router({
  postXAmzTargetAmazonAthenaListNotebookSessions: t.procedure
    .input(ListNotebookSessionsRequestSchema)
    .output(ListNotebookSessionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
