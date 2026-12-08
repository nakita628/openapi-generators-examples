import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountNameSchema } from '../components'

const t = initTRPC.create()

export const authnJwtRouter = t.router({
  postAuthnJwtServiceIdAccountAuthenticate: t.procedure
    .input(
      v.object({ account: AccountNameSchema, service_id: v.pipe(v.string(), v.regex(/^[^ :]+$/)) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthnJwtServiceIdAccountIdAuthenticate: t.procedure
    .input(
      v.object({
        account: AccountNameSchema,
        id: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Represents the user/host identity'),
          v.metadata({ examples: ['SomeUserID'] }),
        ),
        service_id: v.pipe(v.string(), v.regex(/^[^ :]+$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
