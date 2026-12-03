import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  IssuesGetRequestSchema,
  IssuesGetResponseSchema,
  IssuesSearchRequestSchema,
  IssuesSearchResponseSchema,
  IssuesSubscribeRequestSchema,
  IssuesSubscribeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const issuesRouter = t.router({
  postIssuesSearch: t.procedure
    .input(Schema.toStandardSchemaV1(IssuesSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(IssuesSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssuesGet: t.procedure
    .input(Schema.toStandardSchemaV1(IssuesGetRequestSchema))
    .output(Schema.toStandardSchemaV1(IssuesGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssuesSubscribe: t.procedure
    .input(Schema.toStandardSchemaV1(IssuesSubscribeRequestSchema))
    .output(Schema.toStandardSchemaV1(IssuesSubscribeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
