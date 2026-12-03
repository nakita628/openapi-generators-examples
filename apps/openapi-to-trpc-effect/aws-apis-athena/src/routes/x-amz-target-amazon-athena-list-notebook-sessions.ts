import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListNotebookSessionsRequestSchema,
  ListNotebookSessionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListNotebookSessionsRouter = t.router({
  postXAmzTargetAmazonAthenaListNotebookSessions: t.procedure
    .input(Schema.toStandardSchemaV1(ListNotebookSessionsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListNotebookSessionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
