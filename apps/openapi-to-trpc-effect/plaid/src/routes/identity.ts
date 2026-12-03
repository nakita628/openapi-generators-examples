import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  IdentityDocumentsUploadsGetRequestSchema,
  IdentityDocumentsUploadsGetResponseSchema,
  IdentityGetRequestSchema,
  IdentityGetResponseSchema,
  IdentityMatchListRequestSchema,
  IdentityMatchListResponseSchema,
  IdentityMatchRequestSchema,
  IdentityMatchResponseSchema,
  IdentityRefreshRequestSchema,
  IdentityRefreshResponseSchema,
} from '../components'

const t = initTRPC.create()

export const identityRouter = t.router({
  postIdentityGet: t.procedure
    .input(Schema.toStandardSchemaV1(IdentityGetRequestSchema))
    .output(Schema.toStandardSchemaV1(IdentityGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityDocumentsUploadsGet: t.procedure
    .input(Schema.toStandardSchemaV1(IdentityDocumentsUploadsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(IdentityDocumentsUploadsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityMatch: t.procedure
    .input(Schema.toStandardSchemaV1(IdentityMatchRequestSchema))
    .output(Schema.toStandardSchemaV1(IdentityMatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityMatchList: t.procedure
    .input(Schema.toStandardSchemaV1(IdentityMatchListRequestSchema))
    .output(Schema.toStandardSchemaV1(IdentityMatchListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(IdentityRefreshRequestSchema))
    .output(Schema.toStandardSchemaV1(IdentityRefreshResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
