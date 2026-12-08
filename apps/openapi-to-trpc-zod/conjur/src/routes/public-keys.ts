import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountNameSchema, KindSchema, ResourceIDSchema } from '../components'

const t = initTRPC.create()

export const publicKeysRouter = t.router({
  getPublicKeysAccountKindIdentifier: t.procedure
    .input(
      z.object({
        account: AccountNameSchema,
        kind: z.intersection(KindSchema, z.any().meta({ examples: ['user'] })),
        identifier: z.intersection(ResourceIDSchema, z.any().meta({ examples: ['admin'] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
