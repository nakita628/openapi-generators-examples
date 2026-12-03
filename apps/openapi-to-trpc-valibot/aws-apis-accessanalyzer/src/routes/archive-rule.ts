import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const archiveRuleRouter = t.router({
  putArchiveRule: t.procedure
    .input(
      v.object({
        analyzerArn: v.pipe(
          v.pipe(v.string(), v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)),
          v.description('The Amazon resource name (ARN) of the analyzer.'),
        ),
        ruleName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z][A-Za-z0-9_.-]*/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The name of the rule to apply.'),
        ),
        clientToken: v.optional(v.pipe(v.string(), v.description('A client token.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
