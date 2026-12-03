import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PostureFieldListResponseSchema } from '../components'

const t = initTRPC.create()

export const postureFieldsRouter = t.router({
  getPostureFields: t.procedure
    .input(
      v.partial(
        v.object({
          provider: v.picklist([
            'firezone',
            'intune',
            'iru',
            'defender',
            'santa',
            'sentinelone',
            'sophos',
          ]),
        }),
      ),
    )
    .output(PostureFieldListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
