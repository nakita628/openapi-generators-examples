import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConfigurationPageInfoSchema } from '../components'

const t = initTRPC.create()

export const webRouter = t.router({
  getWebConfigurationPage: t.procedure
    .input(v.partial(v.object({ name: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebConfigurationPages: t.procedure
    .input(v.partial(v.object({ enableInMainMenu: v.boolean() })))
    .output(v.array(ConfigurationPageInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
