import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionSetTypeConfigurationRouter = t.router({
  getActionSetTypeConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TypeArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/,
              ),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          Configuration: Schema.String.check(
            Schema.isPattern(/[\s\S]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 204800, {
              expected: 'a string of at most 204800 characters',
            }),
          ),
          ConfigurationAlias: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9]{1,256}$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          TypeName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/,
              ),
              Schema.makeFilter((input) => [...input].length >= 10, {
                expected: 'a string of at least 10 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 204, {
                expected: 'a string of at most 204 characters',
              }),
            ),
          ),
          Type: Schema.optionalKey(Schema.Literals(['RESOURCE', 'MODULE', 'HOOK'])),
          Action: Schema.Literal('SetTypeConfiguration'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetTypeConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SetTypeConfiguration'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
