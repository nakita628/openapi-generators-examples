import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OutputStringSchema } from '../components'

const t = initTRPC.create()

export const ShortenLinkRouter = t.router({
  postShortenLink: t.procedure
    .input(
      z
        .object({ source: z.string().meta({ description: 'String variable or text value' }) })
        .meta({
          examples: [
            { source: 'http://www.somewebsite.com/path1/path2?query1=value&query2=value' },
          ],
        }),
    )
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
