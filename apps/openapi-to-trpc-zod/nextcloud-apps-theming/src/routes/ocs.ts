import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  putOcsV2PhpAppsThemingApiV1ThemeThemeIdEnable: t.procedure
    .input(z.object({ themeId: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsThemingApiV1ThemeThemeId: t.procedure
    .input(z.object({ themeId: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
