import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeTypeRouter = t.router({
  getActionDescribeType: t.procedure
    .input(
      z.object({
        Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
        TypeName: z
          .string()
          .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
          .min(10)
          .max(204)
          .exactOptional(),
        Arn: z
          .string()
          .regex(
            /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/,
          )
          .max(1024)
          .exactOptional(),
        VersionId: z
          .string()
          .regex(/[A-Za-z0-9-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        PublisherId: z
          .string()
          .regex(/[0-9a-zA-Z]{12,40}/)
          .min(1)
          .max(40)
          .exactOptional(),
        PublicVersionNumber: z
          .string()
          .regex(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(.*)$/)
          .min(5)
          .exactOptional(),
        Action: z.literal('DescribeType'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeType: t.procedure
    .input(z.object({ Action: z.literal('DescribeType'), Version: z.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
