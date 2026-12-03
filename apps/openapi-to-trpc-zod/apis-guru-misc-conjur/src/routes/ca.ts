import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountNameSchema } from '../components'

const t = initTRPC.create()

export const caRouter = t.router({
  postCaAccountServiceIdSign: t.procedure
    .input(
      z.object({
        account: AccountNameSchema,
        service_id: z
          .string()
          .min(1)
          .meta({ examples: ['ca-service'] }),
      }),
    )
    .output(z.object({ certificate: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
