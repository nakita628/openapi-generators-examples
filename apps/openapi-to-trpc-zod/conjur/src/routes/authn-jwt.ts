import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountNameSchema } from '../components'

const t = initTRPC.create()

export const authnJwtRouter = t.router({
  postAuthnJwtServiceIdAccountAuthenticate: t.procedure
    .input(z.object({ account: AccountNameSchema, service_id: z.string().regex(/^[^ :]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthnJwtServiceIdAccountIdAuthenticate: t.procedure
    .input(
      z.object({
        account: AccountNameSchema,
        id: z
          .string()
          .min(1)
          .meta({ description: 'Represents the user/host identity', examples: ['SomeUserID'] }),
        service_id: z.string().regex(/^[^ :]+$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
