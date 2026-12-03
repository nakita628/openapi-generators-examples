import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StackResourceDriftStatusSchema } from '../components'

const t = initTRPC.create()

export const ActionListStackInstanceResourceDriftsRouter = t.router({
  getActionListStackInstanceResourceDrifts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StackSetName: Schema.String.check(
            Schema.isPattern(
              /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
            ),
          ),
          NextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          StackInstanceResourceDriftStatuses: Schema.optionalKey(
            Schema.Array(StackResourceDriftStatusSchema).check(
              Schema.isMinLength(1),
              Schema.isMaxLength(4),
            ),
          ),
          StackInstanceAccount: Schema.String.check(Schema.isPattern(/^[0-9]{12}$/)),
          StackInstanceRegion: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,128}$/)),
          OperationId: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          CallAs: Schema.optionalKey(Schema.Literals(['SELF', 'DELEGATED_ADMIN'])),
          Action: Schema.Literal('ListStackInstanceResourceDrifts'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListStackInstanceResourceDrifts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ListStackInstanceResourceDrifts'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
