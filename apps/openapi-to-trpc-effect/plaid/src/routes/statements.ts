import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(StatementsListRequestSchema))
    .output(Schema.toStandardSchemaV1(StatementsListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatementsDownload: t.procedure
    .input(Schema.toStandardSchemaV1(StatementsDownloadRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatementsRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(StatementsRefreshRequestSchema))
    .output(Schema.toStandardSchemaV1(StatementsRefreshResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
