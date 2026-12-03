import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ColorsSchema } from '../components'

const t = initTRPC.create()

export const colorsRouter = t.router({
  getColors: t.procedure
    .input(
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
    )
    .output(ColorsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
