import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RegisterAccountRequestBodySchema,
  RequestCodeRequestBodySchema,
  RequestCodeResponseSchema,
  SetShardsRequestBodySchema,
} from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  postAccount: t.procedure
    .input(Schema.toStandardSchemaV1(RequestCodeRequestBodySchema))
    .output(Schema.toStandardSchemaV1(RequestCodeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountShards: t.procedure
    .input(Schema.toStandardSchemaV1(SetShardsRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountVerify: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterAccountRequestBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
