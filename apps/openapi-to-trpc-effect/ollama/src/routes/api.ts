import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(GenerateRequestSchema))
    .output(Schema.toStandardSchemaV1(GenerateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiChat: t.procedure
    .input(Schema.toStandardSchemaV1(ChatRequestSchema))
    .output(Schema.toStandardSchemaV1(ChatResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmbed: t.procedure
    .input(Schema.toStandardSchemaV1(EmbedRequestSchema))
    .output(Schema.toStandardSchemaV1(EmbedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTags: t.procedure.output(Schema.toStandardSchemaV1(ListResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPs: t.procedure.output(Schema.toStandardSchemaV1(PsResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiShow: t.procedure
    .input(Schema.toStandardSchemaV1(ShowRequestSchema))
    .output(Schema.toStandardSchemaV1(ShowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCreate: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRequestSchema))
    .output(Schema.toStandardSchemaV1(StatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBlobsDigest: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ digest: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headApiBlobsDigest: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ digest: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCopy: t.procedure
    .input(Schema.toStandardSchemaV1(CopyRequestSchema))
    .output(Schema.toStandardSchemaV1(StatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPull: t.procedure
    .input(Schema.toStandardSchemaV1(PullRequestSchema))
    .output(Schema.toStandardSchemaV1(StatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPush: t.procedure
    .input(Schema.toStandardSchemaV1(PushRequestSchema))
    .output(Schema.toStandardSchemaV1(StatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVersion: t.procedure.output(Schema.toStandardSchemaV1(VersionResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          range: Schema.Literals(['24h', '7d', '30d']).pipe(
            Schema.withDecodingDefault(Effect.succeed('7d')),
          ),
          scope: Schema.Literals(['self', 'team']).pipe(
            Schema.withDecodingDefault(Effect.succeed('self')),
          ),
          group_by: Schema.optionalKey(Schema.Literal('model')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBalance: t.procedure.output(Schema.toStandardSchemaV1(BalanceResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
