import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionRegisterPublisherRouter = t.router({
  getActionRegisterPublisher: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AcceptTermsAndConditions: Schema.optionalKey(Schema.Boolean),
          ConnectionArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          Action: Schema.Literal('RegisterPublisher'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterPublisher: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('RegisterPublisher'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
