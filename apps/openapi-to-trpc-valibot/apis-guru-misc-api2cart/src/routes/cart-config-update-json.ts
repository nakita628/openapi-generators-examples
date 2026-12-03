import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CartConfigUpdateSchema } from '../components'

const t = initTRPC.create()

export const cartConfigUpdateJsonRouter = t.router({
  putCartConfigUpdateJson: t.procedure
    .input(CartConfigUpdateSchema)
    .output(
      v.partial(
        v.object({
          result: v.object({}),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
