import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionTestTypeRouter = t.router({
  getActionTestType: t.procedure
    .input(
      z.object({
        Arn: z
          .string()
          .regex(
            /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/,
          )
          .max(1024)
          .exactOptional(),
        Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
        TypeName: z
          .string()
          .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
          .min(10)
          .max(204)
          .exactOptional(),
        VersionId: z
          .string()
          .regex(/[A-Za-z0-9-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        LogDeliveryBucket: z
          .string()
          .regex(/[\s\S]+/)
          .min(3)
          .max(63)
          .exactOptional(),
        Action: z.literal('TestType'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTestType: t.procedure
    .input(z.object({ Action: z.literal('TestType'), Version: z.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
