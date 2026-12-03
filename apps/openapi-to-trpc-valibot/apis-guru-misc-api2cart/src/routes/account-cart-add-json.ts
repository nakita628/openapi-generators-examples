import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountCartAddSchema } from '../components'

const t = initTRPC.create()

export const accountCartAddJsonRouter = t.router({
  postAccountCartAddJson: t.procedure
    .input(AccountCartAddSchema)
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ store_key: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
