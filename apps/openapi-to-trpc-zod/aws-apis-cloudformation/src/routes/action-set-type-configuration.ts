import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSetTypeConfigurationRouter = t.router({
  getActionSetTypeConfiguration: t.procedure
    .input(
      z.object({
        TypeArn: z
          .string()
          .regex(
            /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/,
          )
          .max(1024)
          .exactOptional(),
        Configuration: z
          .string()
          .regex(/[\s\S]+/)
          .min(1)
          .max(204800),
        ConfigurationAlias: z
          .string()
          .regex(/^[a-zA-Z0-9]{1,256}$/)
          .min(1)
          .max(256)
          .exactOptional(),
        TypeName: z
          .string()
          .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
          .min(10)
          .max(204)
          .exactOptional(),
        Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
        Action: z.literal('SetTypeConfiguration'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetTypeConfiguration: t.procedure
    .input(
      z.object({ Action: z.literal('SetTypeConfiguration'), Version: z.literal('2010-05-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
