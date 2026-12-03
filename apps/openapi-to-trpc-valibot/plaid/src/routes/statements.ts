import { initTRPC, TRPCError } from '@trpc/server'
import {
  StatementsDownloadRequestSchema,
  StatementsListRequestSchema,
  StatementsListResponseSchema,
  StatementsRefreshRequestSchema,
  StatementsRefreshResponseSchema,
} from '../components'

const t = initTRPC.create()

export const statementsRouter = t.router({
  postStatementsList: t.procedure
    .input(StatementsListRequestSchema)
    .output(StatementsListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatementsDownload: t.procedure.input(StatementsDownloadRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postStatementsRefresh: t.procedure
    .input(StatementsRefreshRequestSchema)
    .output(StatementsRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
