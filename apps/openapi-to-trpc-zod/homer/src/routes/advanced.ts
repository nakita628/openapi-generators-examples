import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        'page[limit]': z.int().min(1).max(1000).exactOptional(),
        'filter[category]': z.string().exactOptional(),
        'filter[param]': z.string().exactOptional(),
      }),
    )
    .output(GlobalSettingListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdvanced: t.procedure
    .input(GlobalSettingUpsertSchema)
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdvancedGuid: t.procedure
    .input(z.object({ guid: z.string() }))
    .output(GlobalSettingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdvancedGuid: t.procedure
    .input(
      z.object({
        guid: z.string(),
        partid: z.int().exactOptional(),
        category: z.string(),
        param: z.string().exactOptional(),
        data: z.object({}).exactOptional(),
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdvancedGuid: t.procedure.input(z.object({ guid: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
