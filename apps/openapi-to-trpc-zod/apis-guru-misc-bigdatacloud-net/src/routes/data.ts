import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const dataRouter = t.router({
  getDataIpGeolocationFull: t.procedure
    .input(
      z.object({
        ip: z
          .string()
          .meta({ examples: ['193.114.112.122'] })
          .exactOptional(),
        localityLanguage: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
        key: z
          .string()
          .meta({ examples: ['{{API KEY}}'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataIpGeolocationWithConfidence: t.procedure
    .input(
      z.object({
        ip: z
          .string()
          .meta({ examples: ['193.114.112.122'] })
          .exactOptional(),
        localityLanguage: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
        key: z
          .string()
          .meta({ examples: ['{{API KEY}}'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
