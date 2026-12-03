import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SubaccountAddRequestSchema,
  SubaccountAddResponseSchema,
  SubaccountRequestSchema,
  SubaccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const subaccountRouter = t.router({
  putSubaccount: t.procedure
    .input(Schema.toStandardSchemaV1(SubaccountRequestSchema))
    .output(Schema.toStandardSchemaV1(SubaccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubaccount: t.procedure
    .input(Schema.toStandardSchemaV1(SubaccountAddRequestSchema))
    .output(Schema.toStandardSchemaV1(SubaccountAddResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
