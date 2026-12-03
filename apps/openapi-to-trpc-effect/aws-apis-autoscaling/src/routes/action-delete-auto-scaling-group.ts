import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteAutoScalingGroupRouter = t.router({
  getActionDeleteAutoScalingGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AutoScalingGroupName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          ForceDelete: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('DeleteAutoScalingGroup'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteAutoScalingGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteAutoScalingGroup'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
