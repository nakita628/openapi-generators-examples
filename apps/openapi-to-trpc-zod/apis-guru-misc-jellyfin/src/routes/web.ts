import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConfigurationPageInfoSchema, ConfigurationPageTypeSchema } from '../components'

const t = initTRPC.create()

export const webRouter = t.router({
  getWebConfigurationPage: t.procedure
    .input(
      z.object({
        name: z.string().nullable().meta({ description: 'The name of the page.' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebConfigurationPages: t.procedure
    .input(
      z.object({
        enableInMainMenu: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether to enable in the main menu.' })
          .exactOptional(),
        pageType: ConfigurationPageTypeSchema.exactOptional(),
      }),
    )
    .output(z.array(ConfigurationPageInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
