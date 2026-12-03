import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagKeyTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionUntagServerCertificateRouter = t.router({
  getActionUntagServerCertificate: t.procedure
    .input(
      v.object({
        ServerCertificateName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        TagKeys: v.pipe(v.array(TagKeyTypeSchema), v.maxLength(50)),
        Action: v.literal('UntagServerCertificate'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUntagServerCertificate: t.procedure
    .input(
      v.object({ Action: v.literal('UntagServerCertificate'), Version: v.literal('2010-05-08') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
