import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagKeyTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionUntagServerCertificateRouter = t.router({
  getActionUntagServerCertificate: t.procedure
    .input(
      z.object({
        ServerCertificateName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        TagKeys: z.array(TagKeyTypeSchema).max(50),
        Action: z.literal('UntagServerCertificate'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUntagServerCertificate: t.procedure
    .input(
      z.object({ Action: z.literal('UntagServerCertificate'), Version: z.literal('2010-05-08') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
