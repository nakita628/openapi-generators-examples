import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreditBankEmploymentGetRequestSchema,
  CreditBankEmploymentGetResponseSchema,
  TransactionsEnhanceGetRequestSchema,
  TransactionsEnhanceGetResponseSchema,
  TransactionsRulesCreateRequestSchema,
  TransactionsRulesCreateResponseSchema,
  TransactionsRulesListRequestSchema,
  TransactionsRulesListResponseSchema,
  TransactionsRulesRemoveRequestSchema,
  TransactionsRulesRemoveResponseSchema,
} from '../components'

const t = initTRPC.create()

export const betaRouter = t.router({
  postBetaCreditV1BankEmploymentGet: t.procedure
    .input(Schema.toStandardSchemaV1(CreditBankEmploymentGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreditBankEmploymentGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaTransactionsRulesV1Create: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionsRulesCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TransactionsRulesCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaTransactionsRulesV1List: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionsRulesListRequestSchema))
    .output(Schema.toStandardSchemaV1(TransactionsRulesListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaTransactionsRulesV1Remove: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionsRulesRemoveRequestSchema))
    .output(Schema.toStandardSchemaV1(TransactionsRulesRemoveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetaTransactionsV1Enhance: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionsEnhanceGetRequestSchema))
    .output(Schema.toStandardSchemaV1(TransactionsEnhanceGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
