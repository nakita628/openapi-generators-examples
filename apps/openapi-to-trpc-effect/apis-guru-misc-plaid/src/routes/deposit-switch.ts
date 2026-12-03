import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DepositSwitchAltCreateRequestSchema,
  DepositSwitchAltCreateResponseSchema,
  DepositSwitchCreateRequestSchema,
  DepositSwitchCreateResponseSchema,
  DepositSwitchGetRequestSchema,
  DepositSwitchGetResponseSchema,
  DepositSwitchTokenCreateRequestSchema,
  DepositSwitchTokenCreateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const depositSwitchRouter = t.router({
  postDepositSwitchAltCreate: t.procedure
    .input(Schema.toStandardSchemaV1(DepositSwitchAltCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(DepositSwitchAltCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDepositSwitchCreate: t.procedure
    .input(Schema.toStandardSchemaV1(DepositSwitchCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(DepositSwitchCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDepositSwitchGet: t.procedure
    .input(Schema.toStandardSchemaV1(DepositSwitchGetRequestSchema))
    .output(Schema.toStandardSchemaV1(DepositSwitchGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDepositSwitchTokenCreate: t.procedure
    .input(Schema.toStandardSchemaV1(DepositSwitchTokenCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(DepositSwitchTokenCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
