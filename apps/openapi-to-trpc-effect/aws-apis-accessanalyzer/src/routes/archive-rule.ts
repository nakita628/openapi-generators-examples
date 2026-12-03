import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const archiveRuleRouter = t.router({
  putArchiveRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analyzerArn: Schema.String.check(
            Schema.isPattern(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
          ).annotate({ description: 'The Amazon resource name (ARN) of the analyzer.' }),
          ruleName: Schema.String.check(
            Schema.isPattern(/[A-Za-z][A-Za-z0-9_.-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The name of the rule to apply.' }),
          clientToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'A client token.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
