import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IdResponseSchema,
  MessageResponseSchema,
  UserProfileResponseSchema,
  UserSettingListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure.output(UserProfileResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMeSettings: t.procedure.output(UserSettingListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMeSettingsCategory: t.procedure
    .input(v.object({ category: v.string(), param: v.string(), data: v.object({}) }))
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeSettingsCategory: t.procedure.input(v.object({ category: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMeDashboardsReset: t.procedure.output(MessageResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
