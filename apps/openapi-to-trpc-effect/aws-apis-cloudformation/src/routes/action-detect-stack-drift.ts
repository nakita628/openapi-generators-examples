import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LogicalResourceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDetectStackDriftRouter = t.router({
  getActionDetectStackDrift: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StackName: Schema.String.check(
            Schema.isPattern(
              /([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          LogicalResourceIds: Schema.optionalKey(
            Schema.Array(LogicalResourceIdSchema).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(200),
            ),
          ),
          Action: Schema.Literal('DetectStackDrift'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetectStackDrift: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DetectStackDrift'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
