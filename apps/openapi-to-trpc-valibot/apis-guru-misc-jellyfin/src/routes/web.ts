import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConfigurationPageInfoSchema, ConfigurationPageTypeSchema } from '../components'

const t = initTRPC.create()

export const webRouter = t.router({
  getWebConfigurationPage: t.procedure
    .input(
      v.partial(
        v.object({ name: v.pipe(v.nullable(v.string()), v.description('The name of the page.')) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebConfigurationPages: t.procedure
    .input(
      v.partial(
        v.object({
          enableInMainMenu: v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether to enable in the main menu.'),
          ),
          pageType: ConfigurationPageTypeSchema,
        }),
      ),
    )
    .output(v.array(ConfigurationPageInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
