import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { APISchema } from '../components'

const t = initTRPC.create()

export const specsRouter = t.router({
  getSpecsProviderApiJson: t.procedure
    .input(
      z.object({
        provider: z
          .string()
          .min(1)
          .max(255)
          .meta({ examples: ['apis.guru'] }),
        api: z
          .string()
          .min(1)
          .max(255)
          .meta({ examples: ['2.1.0'] }),
      }),
    )
    .output(APISchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpecsProviderServiceApiJson: t.procedure
    .input(
      z.object({
        provider: z
          .string()
          .min(1)
          .max(255)
          .meta({ examples: ['apis.guru'] }),
        service: z
          .string()
          .min(1)
          .max(255)
          .meta({ examples: ['graph'] }),
        api: z
          .string()
          .min(1)
          .max(255)
          .meta({ examples: ['2.1.0'] }),
      }),
    )
    .output(APISchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
