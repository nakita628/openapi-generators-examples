import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionUploadServerCertificateRouter = t.router({
  getActionUploadServerCertificate: t.procedure
    .input(
      v.object({
        Path: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/),
            v.minCodePoints(1),
            v.maxCodePoints(512),
          ),
        ),
        ServerCertificateName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        CertificateBody: v.pipe(
          v.string(),
          v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
          v.minCodePoints(1),
          v.maxCodePoints(16384),
        ),
        PrivateKey: v.pipe(
          v.string(),
          v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
          v.minCodePoints(1),
          v.maxCodePoints(16384),
        ),
        CertificateChain: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2097152),
          ),
        ),
        Tags: v.optional(v.pipe(v.array(TagSchema), v.maxLength(50))),
        Action: v.literal('UploadServerCertificate'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUploadServerCertificate: t.procedure
    .input(
      v.object({ Action: v.literal('UploadServerCertificate'), Version: v.literal('2010-05-08') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
