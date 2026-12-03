import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteResourcePolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const deleteResourcePolicyRouter = t.router({
  postDeleteResourcePolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: "The ID of the resource policy you're deleting." }),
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
              "The Amazon Resource Name (ARN) of the resource you're deleting the policy from.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteResourcePolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
