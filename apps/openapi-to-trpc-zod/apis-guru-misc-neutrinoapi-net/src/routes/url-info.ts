import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { URLInfoResponseSchema } from '../components'

const t = initTRPC.create()

export const urlInfoRouter = t.router({
  getUrlInfo: t.procedure
    .input(
      z.object({
        url: z.string(),
        'fetch-content': z.boolean().default(false).exactOptional(),
        'ignore-certificate-errors': z.boolean().default(false).exactOptional(),
        timeout: z.int32().default(60).exactOptional(),
        retry: z.int32().default(0).exactOptional(),
      }),
    )
    .output(URLInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
