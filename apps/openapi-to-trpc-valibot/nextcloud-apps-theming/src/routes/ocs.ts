import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  putOcsV2PhpAppsThemingApiV1ThemeThemeIdEnable: t.procedure
    .input(v.object({ themeId: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsThemingApiV1ThemeThemeId: t.procedure
    .input(v.object({ themeId: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
