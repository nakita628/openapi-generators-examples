import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateInstanceProfileRouter = t.router({
  getActionCreateInstanceProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceProfileName: Schema.String.check(
            Schema.isPattern(/[\w+=,.@-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          Path: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/(\u002F)|(\u002F[\u0021-\u007E]+\u002F)/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 512, {
                expected: 'a string of at most 512 characters',
              }),
            ),
          ),
          Tags: Schema.optionalKey(Schema.Array(TagSchema).check(Schema.isMaxLength(50))),
          Action: Schema.Literal('CreateInstanceProfile'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateInstanceProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateInstanceProfile'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
