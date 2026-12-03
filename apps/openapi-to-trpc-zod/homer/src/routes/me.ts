import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ category: z.string(), param: z.string(), data: z.object({}) }))
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeSettingsCategory: t.procedure.input(z.object({ category: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMeDashboardsReset: t.procedure.output(MessageResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
