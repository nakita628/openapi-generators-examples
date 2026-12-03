import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OnboardingThemeSchema, OnboardingThemesSchema } from '../components'

const t = initTRPC.create()

export const themesRouter = t.router({
  getThemes: t.procedure.output(OnboardingThemesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getThemesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(OnboardingThemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
