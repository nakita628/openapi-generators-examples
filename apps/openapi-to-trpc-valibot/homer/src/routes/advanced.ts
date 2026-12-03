import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          'page[limit]': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          'filter[category]': v.string(),
          'filter[param]': v.string(),
        }),
      ),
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
    .input(v.object({ guid: v.string() }))
    .output(GlobalSettingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdvancedGuid: t.procedure
    .input(
      v.object({
        guid: v.string(),
        partid: v.optional(v.pipe(v.number(), v.integer())),
        category: v.string(),
        param: v.optional(v.string()),
        data: v.optional(v.object({})),
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdvancedGuid: t.procedure.input(v.object({ guid: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
