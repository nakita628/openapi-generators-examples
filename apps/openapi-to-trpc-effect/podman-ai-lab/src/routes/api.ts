import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ChatRequestSchema,
  ChatResponseSchema,
  GenerateRequestSchema,
  GenerateResponseSchema,
  ListResponseSchema,
  ProcessResponseSchema,
  PullRequestSchema,
  ShowRequestSchema,
  ShowResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiVersion: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ version: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['version'].includes(key)),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTags: t.procedure.output(Schema.toStandardSchemaV1(ListResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPull: t.procedure.input(Schema.toStandardSchemaV1(PullRequestSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiShow: t.procedure
    .input(Schema.toStandardSchemaV1(ShowRequestSchema))
    .output(Schema.toStandardSchemaV1(ShowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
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
  getApiPs: t.procedure.output(Schema.toStandardSchemaV1(ProcessResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
