import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const untagRouter = t.router({
  postUntagResourceArn: t.procedure
    .input(
      v.object({
        resourceArn: v.string(),
        TagKeyList: v.pipe(
          v.array(StringSchema),
          v.description(
            'A list of keys to identify which key-value tags to remove from a resource.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
