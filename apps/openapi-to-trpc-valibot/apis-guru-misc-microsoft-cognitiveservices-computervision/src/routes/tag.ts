import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagResultSchema } from '../components'

const t = initTRPC.create()

export const tagRouter = t.router({
  postTag: t.procedure
    .input(
      v.object({
        language: v.optional(v.picklist(['en', 'es', 'ja', 'pt', 'zh']), 'en'),
        url: v.pipe(v.string(), v.description('Publicly reachable URL of an image.')),
      }),
    )
    .output(TagResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
