import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResourceNameSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionPutCompositeAlarmRouter = t.router({
  getActionPutCompositeAlarm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ActionsEnabled: Schema.optionalKey(Schema.Boolean),
          AlarmActions: Schema.optionalKey(
            Schema.Array(ResourceNameSchema).check(Schema.isMaxLength(5)),
          ),
          AlarmDescription: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          AlarmName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          AlarmRule: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 10240, {
              expected: 'a string of at most 10240 characters',
            }),
          ),
          InsufficientDataActions: Schema.optionalKey(
            Schema.Array(ResourceNameSchema).check(Schema.isMaxLength(5)),
          ),
          OKActions: Schema.optionalKey(
            Schema.Array(ResourceNameSchema).check(Schema.isMaxLength(5)),
          ),
          Tags: Schema.optionalKey(Schema.Array(TagSchema)),
          ActionsSuppressor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1600, {
                expected: 'a string of at most 1600 characters',
              }),
            ),
          ),
          ActionsSuppressorWaitPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ActionsSuppressorExtensionPeriod: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Action: Schema.Literal('PutCompositeAlarm'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutCompositeAlarm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('PutCompositeAlarm'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
