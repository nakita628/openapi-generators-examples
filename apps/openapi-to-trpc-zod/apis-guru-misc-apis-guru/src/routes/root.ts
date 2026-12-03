import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { APIsSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getProviderJson: t.procedure
    .input(
      z.object({
        provider: z
          .string()
          .min(1)
          .max(255)
          .meta({ examples: ['apis.guru'] }),
      }),
    )
    .output(APIsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProviderServicesJson: t.procedure
    .input(
      z.object({
        provider: z
          .string()
          .min(1)
          .max(255)
          .meta({ examples: ['apis.guru'] }),
      }),
    )
    .output(z.object({ data: z.array(z.string().min(0)).min(1).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
