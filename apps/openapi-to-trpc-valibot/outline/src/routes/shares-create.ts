import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PolicySchema, ShareSchema } from '../components'

const t = initTRPC.create()

export const sharesCreateRouter = t.router({
  postSharesCreate: t.procedure
    .input(v.union([v.any(), v.any()]))
    .output(v.partial(v.object({ data: ShareSchema, policies: v.array(PolicySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
