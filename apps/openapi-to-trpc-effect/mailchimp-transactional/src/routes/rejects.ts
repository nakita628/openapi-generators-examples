import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RejectsAddRequestSchema,
  RejectsAddResponseSchema,
  RejectsAddSmsRequestSchema,
  RejectsDeleteRequestSchema,
  RejectsDeleteResponseSchema,
  RejectsDeleteSmsRequestSchema,
  RejectsListRequestSchema,
  RejectsListResponseSchema,
  RejectsListSmsRequestSchema,
  RejectsListSmsResponseSchema,
  RejectsSmsRejectSchema,
} from '../components'

const t = initTRPC.create()

export const rejectsRouter = t.router({
  postRejectsAdd: t.procedure
    .input(Schema.toStandardSchemaV1(RejectsAddRequestSchema))
    .output(Schema.toStandardSchemaV1(RejectsAddResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRejectsAddSms: t.procedure
    .input(Schema.toStandardSchemaV1(RejectsAddSmsRequestSchema))
    .output(Schema.toStandardSchemaV1(RejectsSmsRejectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRejectsList: t.procedure
    .input(Schema.toStandardSchemaV1(RejectsListRequestSchema))
    .output(Schema.toStandardSchemaV1(RejectsListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRejectsListSms: t.procedure
    .input(Schema.toStandardSchemaV1(RejectsListSmsRequestSchema))
    .output(Schema.toStandardSchemaV1(RejectsListSmsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRejectsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(RejectsDeleteRequestSchema))
    .output(Schema.toStandardSchemaV1(RejectsDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRejectsDeleteSms: t.procedure
    .input(Schema.toStandardSchemaV1(RejectsDeleteSmsRequestSchema))
    .output(Schema.toStandardSchemaV1(RejectsSmsRejectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
