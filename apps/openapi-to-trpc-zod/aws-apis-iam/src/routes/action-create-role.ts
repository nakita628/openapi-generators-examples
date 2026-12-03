import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateRoleRouter = t.router({
  getActionCreateRole: t.procedure
    .input(
      z.object({
        Path: z
          .string()
          .regex(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/)
          .min(1)
          .max(512)
          .exactOptional(),
        RoleName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(64),
        AssumeRolePolicyDocument: z
          .string()
          .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .min(1)
          .max(131072),
        Description: z
          .string()
          .regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/)
          .max(1000)
          .exactOptional(),
        MaxSessionDuration: z.int().min(3600).max(43200).exactOptional(),
        PermissionsBoundary: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          })
          .exactOptional(),
        Tags: z.array(TagSchema).max(50).exactOptional(),
        Action: z.literal('CreateRole'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateRole: t.procedure
    .input(z.object({ Action: z.literal('CreateRole'), Version: z.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
