import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GlobalSettingListResponseSchema,
  GlobalSettingResponseSchema,
  GlobalSettingUpsertSchema,
  IdResponseSchema,
} from '../components'

const t = initTRPC.create()

export const advancedRouter = t.router({
  getAdvanced: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          'filter[category]': Schema.optionalKey(Schema.String),
          'filter[param]': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalSettingListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdvanced: t.procedure
    .input(Schema.toStandardSchemaV1(GlobalSettingUpsertSchema))
    .output(Schema.toStandardSchemaV1(IdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdvancedGuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String })))
    .output(Schema.toStandardSchemaV1(GlobalSettingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdvancedGuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guid: Schema.String,
          partid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          category: Schema.String,
          param: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdvancedGuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
