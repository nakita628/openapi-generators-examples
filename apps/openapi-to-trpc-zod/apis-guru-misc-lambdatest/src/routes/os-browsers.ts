import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OsBrowsersSchema } from '../components'

const t = initTRPC.create()

export const osBrowsersRouter = t.router({
  getOsBrowsers: t.procedure
    .input(z.object({ os: z.string().exactOptional() }))
    .output(OsBrowsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
