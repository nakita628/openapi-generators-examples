import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionResyncMFADeviceRouter = t.router({
  getActionResyncMFADevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserName: Schema.String.check(
            Schema.isPattern(/[\w+=,.@-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          SerialNumber: Schema.String.check(
            Schema.isPattern(/[\w+=\/:,.@-]+/),
            Schema.makeFilter((input) => [...input].length >= 9, {
              expected: 'a string of at least 9 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          AuthenticationCode1: Schema.String.check(
            Schema.isPattern(/[\d]+/),
            Schema.makeFilter((input) => [...input].length === 6, {
              expected: 'a string of 6 characters',
            }),
          ),
          AuthenticationCode2: Schema.String.check(
            Schema.isPattern(/[\d]+/),
            Schema.makeFilter((input) => [...input].length === 6, {
              expected: 'a string of 6 characters',
            }),
          ),
          Action: Schema.Literal('ResyncMFADevice'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResyncMFADevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ResyncMFADevice'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
