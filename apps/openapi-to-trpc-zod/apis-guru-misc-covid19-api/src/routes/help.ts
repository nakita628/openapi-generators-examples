import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const helpRouter = t.router({
  getHelpCountries: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() }))
    .output(
      z.array(
        z.object({
          'alpha-2-code': z.string().exactOptional(),
          'alpha-3-code': z.string().exactOptional(),
          latitude: z.float32().exactOptional(),
          longitude: z.float32().exactOptional(),
          name: z.string().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
