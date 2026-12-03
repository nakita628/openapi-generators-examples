import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DateTimeJsonResponseSchema, ListJsonResponseSchema } from '../components'

const t = initTRPC.create()

export const timezoneRouter = t.router({
  getTimezone: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTimezoneArea: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ area: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListJsonResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimezoneAreaTxt: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ area: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimezoneAreaLocation: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ area: Schema.String, location: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(DateTimeJsonResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimezoneAreaLocationTxt: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ area: Schema.String, location: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimezoneAreaLocationRegion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ area: Schema.String, location: Schema.String, region: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DateTimeJsonResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimezoneAreaLocationRegionTxt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ area: Schema.String, location: Schema.String, region: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
