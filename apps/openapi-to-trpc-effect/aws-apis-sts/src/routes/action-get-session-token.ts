import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionGetSessionTokenRouter = t.router({
  getActionGetSessionToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DurationSeconds: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(900),
              Schema.isLessThanOrEqualTo(129600),
            ),
          ),
          SerialNumber: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\w+=\/:,.@-]*/),
              Schema.makeFilter((input) => [...input].length >= 9, {
                expected: 'a string of at least 9 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          TokenCode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\d]*/),
              Schema.makeFilter((input) => [...input].length === 6, {
                expected: 'a string of 6 characters',
              }),
            ),
          ),
          Action: Schema.Literal('GetSessionToken'),
          Version: Schema.Literal('2011-06-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSessionToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('GetSessionToken'),
          Version: Schema.Literal('2011-06-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
