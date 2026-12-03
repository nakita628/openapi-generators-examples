import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConfigurationPageInfoSchema } from '../components'

const t = initTRPC.create()

export const webRouter = t.router({
  getWebConfigurationPage: t.procedure
    .input(z.object({ name: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebConfigurationPages: t.procedure
    .input(z.object({ enableInMainMenu: z.boolean().exactOptional() }))
    .output(z.array(ConfigurationPageInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
