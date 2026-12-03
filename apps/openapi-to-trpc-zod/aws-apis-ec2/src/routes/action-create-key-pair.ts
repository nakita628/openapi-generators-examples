import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateKeyPairRouter = t.router({
  getActionCreateKeyPair: t.procedure
    .input(
      z.object({
        KeyName: z.string(),
        DryRun: z.boolean().exactOptional(),
        KeyType: z.enum(['rsa', 'ed25519']).exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        KeyFormat: z.enum(['pem', 'ppk']).exactOptional(),
        Action: z.literal('CreateKeyPair'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateKeyPair: t.procedure
    .input(z.object({ Action: z.literal('CreateKeyPair'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
