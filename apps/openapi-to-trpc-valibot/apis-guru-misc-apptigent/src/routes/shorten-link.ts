import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OutputStringSchema } from '../components'

const t = initTRPC.create()

export const ShortenLinkRouter = t.router({
  postShortenLink: t.procedure
    .input(
      v.pipe(
        v.object({ source: v.pipe(v.string(), v.description('String variable or text value')) }),
        v.metadata({
          examples: [
            { source: 'http://www.somewebsite.com/path1/path2?query1=value&query2=value' },
          ],
        }),
      ),
    )
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
