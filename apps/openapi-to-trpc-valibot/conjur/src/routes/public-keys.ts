import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountNameSchema, KindSchema, ResourceIDSchema } from '../components'

const t = initTRPC.create()

export const publicKeysRouter = t.router({
  getPublicKeysAccountKindIdentifier: t.procedure
    .input(
      v.object({
        account: AccountNameSchema,
        kind: v.intersect([KindSchema, v.pipe(v.any(), v.metadata({ examples: ['user'] }))]),
        identifier: v.intersect([
          ResourceIDSchema,
          v.pipe(v.any(), v.metadata({ examples: ['admin'] })),
        ]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
