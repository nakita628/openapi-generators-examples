import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountNameSchema } from '../components'

const t = initTRPC.create()

export const caRouter = t.router({
  postCaAccountServiceIdSign: t.procedure
    .input(
      v.object({
        account: AccountNameSchema,
        service_id: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['ca-service'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ certificate: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
