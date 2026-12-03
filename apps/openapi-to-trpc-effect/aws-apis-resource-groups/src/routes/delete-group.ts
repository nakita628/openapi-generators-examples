import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteGroupOutputSchema } from '../components'

const t = initTRPC.create()

export const deleteGroupRouter = t.router({
  postDeleteGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GroupName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9_\.-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 300, {
                expected: 'a string of at most 300 characters',
              }),
            ).annotate({
              description: "Deprecated - don't use this parameter. Use <code>Group</code> instead.",
            }),
          ),
          Group: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
              ),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1600, {
                expected: 'a string of at most 1600 characters',
              }),
            ).annotate({ description: 'The name or the ARN of the resource group to delete.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteGroupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
