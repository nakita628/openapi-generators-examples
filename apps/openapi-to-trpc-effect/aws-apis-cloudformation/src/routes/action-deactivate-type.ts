import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeactivateTypeRouter = t.router({
  getActionDeactivateType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          Arn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/,
              ),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          Action: Schema.Literal('DeactivateType'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeactivateType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeactivateType'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
