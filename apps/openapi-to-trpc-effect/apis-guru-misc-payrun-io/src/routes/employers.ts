import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EmployerSchema, LinkCollectionSchema, LinkSchema } from '../components'

const t = initTRPC.create()

export const EmployersRouter = t.router({
  getEmployers: t.procedure.output(Schema.toStandardSchemaV1(LinkCollectionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEmployers: t.procedure
    .input(Schema.toStandardSchemaV1(EmployerSchema))
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployersSummary: t.procedure
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployersTagTagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ TagId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployersTags: t.procedure
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployersEffectiveDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployersEffectiveDateSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EffectiveDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
