import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SubaccountsAddRequestSchema,
  SubaccountsDeleteRequestSchema,
  SubaccountsInfoRequestSchema,
  SubaccountsInfoResponseSchema,
  SubaccountsListRequestSchema,
  SubaccountsListResponseSchema,
  SubaccountsPauseRequestSchema,
  SubaccountsResumeRequestSchema,
  SubaccountsSubaccountSchema,
  SubaccountsUpdateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const subaccountsRouter = t.router({
  postSubaccountsList: t.procedure
    .input(Schema.toStandardSchemaV1(SubaccountsListRequestSchema))
    .output(Schema.toStandardSchemaV1(SubaccountsListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubaccountsAdd: t.procedure
    .input(Schema.toStandardSchemaV1(SubaccountsAddRequestSchema))
    .output(Schema.toStandardSchemaV1(SubaccountsSubaccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubaccountsInfo: t.procedure
    .input(Schema.toStandardSchemaV1(SubaccountsInfoRequestSchema))
    .output(Schema.toStandardSchemaV1(SubaccountsInfoResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubaccountsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(SubaccountsUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(SubaccountsSubaccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubaccountsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(SubaccountsDeleteRequestSchema))
    .output(Schema.toStandardSchemaV1(SubaccountsSubaccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubaccountsPause: t.procedure
    .input(Schema.toStandardSchemaV1(SubaccountsPauseRequestSchema))
    .output(Schema.toStandardSchemaV1(SubaccountsSubaccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubaccountsResume: t.procedure
    .input(Schema.toStandardSchemaV1(SubaccountsResumeRequestSchema))
    .output(Schema.toStandardSchemaV1(SubaccountsSubaccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
