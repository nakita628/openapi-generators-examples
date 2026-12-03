import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PolicyDescriptorTypeSchema,
  ProvidedContextSchema,
  TagKeyTypeSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionAssumeRoleRouter = t.router({
  getActionAssumeRole: t.procedure
    .input(
      z.object({
        RoleArn: z
          .string()
          .regex(
            /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]+/,
          )
          .min(20)
          .max(2048),
        RoleSessionName: z
          .string()
          .regex(/[\w+=,.@-]*/)
          .min(2)
          .max(64),
        PolicyArns: z.array(PolicyDescriptorTypeSchema).exactOptional(),
        Policy: z
          .string()
          .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .min(1)
          .max(2048)
          .exactOptional(),
        DurationSeconds: z.int().min(900).max(43200).exactOptional(),
        Tags: z.array(TagSchema).max(50).exactOptional(),
        TransitiveTagKeys: z.array(TagKeyTypeSchema).max(50).exactOptional(),
        ExternalId: z
          .string()
          .regex(/[\w+=,.@:\/-]*/)
          .min(2)
          .max(1224)
          .exactOptional(),
        SerialNumber: z
          .string()
          .regex(/[\w+=\/:,.@-]*/)
          .min(9)
          .max(256)
          .exactOptional(),
        TokenCode: z.string().regex(/[\d]*/).length(6).exactOptional(),
        SourceIdentity: z
          .string()
          .regex(/[\w+=,.@-]*/)
          .min(2)
          .max(64)
          .exactOptional(),
        ProvidedContexts: z.array(ProvidedContextSchema).max(5).exactOptional(),
        Action: z.literal('AssumeRole'),
        Version: z.literal('2011-06-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssumeRole: t.procedure
    .input(z.object({ Action: z.literal('AssumeRole'), Version: z.literal('2011-06-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
