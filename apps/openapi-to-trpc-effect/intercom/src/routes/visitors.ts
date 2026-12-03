import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ContactSchema,
  ConvertVisitorRequestSchema,
  UpdateVisitorRequestSchema,
  VisitorSchema,
} from '../components'

const t = initTRPC.create()

export const visitorsRouter = t.router({
  getVisitors: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(VisitorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVisitors: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateVisitorRequestSchema))
    .output(Schema.toStandardSchemaV1(VisitorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVisitorsConvert: t.procedure
    .input(Schema.toStandardSchemaV1(ConvertVisitorRequestSchema))
    .output(Schema.toStandardSchemaV1(ContactSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
