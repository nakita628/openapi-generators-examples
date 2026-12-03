import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const archiveRuleRouter = t.router({
  putArchiveRule: t.procedure
    .input(
      z.object({
        analyzerArn: z
          .string()
          .regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
          .meta({ description: 'The Amazon resource name (ARN) of the analyzer.' }),
        ruleName: z
          .string()
          .regex(/[A-Za-z][A-Za-z0-9_.-]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the rule to apply.' }),
        clientToken: z.string().meta({ description: 'A client token.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
