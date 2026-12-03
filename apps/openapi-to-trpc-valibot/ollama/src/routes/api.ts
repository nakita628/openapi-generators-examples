import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BalanceResponseSchema,
  ChatRequestSchema,
  ChatResponseSchema,
  CopyRequestSchema,
  CreateRequestSchema,
  DeleteRequestSchema,
  EmbedRequestSchema,
  EmbedResponseSchema,
  GenerateRequestSchema,
  GenerateResponseSchema,
  ListResponseSchema,
  PsResponseSchema,
  PullRequestSchema,
  PushRequestSchema,
  ShowRequestSchema,
  ShowResponseSchema,
  StatusResponseSchema,
  UsageResponseSchema,
  VersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiGenerate: t.procedure
    .input(GenerateRequestSchema)
    .output(GenerateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChat: t.procedure
    .input(ChatRequestSchema)
    .output(ChatResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmbed: t.procedure
    .input(EmbedRequestSchema)
    .output(EmbedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTags: t.procedure.output(ListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPs: t.procedure.output(PsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiShow: t.procedure
    .input(ShowRequestSchema)
    .output(ShowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCreate: t.procedure
    .input(CreateRequestSchema)
    .output(StatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlobsDigest: t.procedure.input(v.object({ digest: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  headApiBlobsDigest: t.procedure.input(v.object({ digest: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCopy: t.procedure
    .input(CopyRequestSchema)
    .output(StatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPull: t.procedure
    .input(PullRequestSchema)
    .output(StatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPush: t.procedure
    .input(PushRequestSchema)
    .output(StatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDelete: t.procedure.input(DeleteRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiVersion: t.procedure.output(VersionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUsage: t.procedure
    .input(
      v.object({
        range: v.optional(v.picklist(['24h', '7d', '30d']), '7d'),
        scope: v.optional(v.picklist(['self', 'team']), 'self'),
        group_by: v.optional(v.literal('model')),
      }),
    )
    .output(UsageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBalance: t.procedure.output(BalanceResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
