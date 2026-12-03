import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateSAMLProviderRouter = t.router({
  getActionCreateSAMLProvider: t.procedure
    .input(
      z.object({
        SAMLMetadataDocument: z.string().min(1000).max(10000000),
        Name: z
          .string()
          .regex(/[\w._-]+/)
          .min(1)
          .max(128),
        Tags: z.array(TagSchema).max(50).exactOptional(),
        Action: z.literal('CreateSAMLProvider'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSAMLProvider: t.procedure
    .input(z.object({ Action: z.literal('CreateSAMLProvider'), Version: z.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
