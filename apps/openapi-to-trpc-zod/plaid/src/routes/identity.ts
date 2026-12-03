import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(IdentityGetRequestSchema)
    .output(IdentityGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityDocumentsUploadsGet: t.procedure
    .input(IdentityDocumentsUploadsGetRequestSchema)
    .output(IdentityDocumentsUploadsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityMatch: t.procedure
    .input(IdentityMatchRequestSchema)
    .output(IdentityMatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityMatchList: t.procedure
    .input(IdentityMatchListRequestSchema)
    .output(IdentityMatchListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityRefresh: t.procedure
    .input(IdentityRefreshRequestSchema)
    .output(IdentityRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
