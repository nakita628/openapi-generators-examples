import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutResourcePolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const putResourcePolicyRouter = t.router({
  postPutResourcePolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 4000, {
              expected: 'a string of at most 4000 characters',
            }),
          ).annotate({ description: 'Details of the resource policy.' }),
          resourceArn: Schema.String.check(
            Schema.isPattern(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of the response plan to add the resource policy to.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutResourcePolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
