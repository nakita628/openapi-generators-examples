import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const cartValidateJsonRouter = t.router({
  getCartValidateJson: t.procedure
    .input(v.object({ validate_version: v.optional(v.boolean(), false) }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ status: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
