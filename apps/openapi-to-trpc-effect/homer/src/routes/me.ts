import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  IdResponseSchema,
  MessageResponseSchema,
  UserProfileResponseSchema,
  UserSettingListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure.output(Schema.toStandardSchemaV1(UserProfileResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMeSettings: t.procedure
    .output(Schema.toStandardSchemaV1(UserSettingListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMeSettingsCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ category: Schema.String, param: Schema.String, data: Schema.Struct({}) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeSettingsCategory: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeDashboardsReset: t.procedure
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
