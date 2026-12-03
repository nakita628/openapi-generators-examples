import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDeletionProtectionOutputSchema } from '../components'

const t = initTRPC.create()

export const updateDeletionProtectionRouter = t.router({
  postUpdateDeletionProtection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          arn: Schema.String.check(
            Schema.isPattern(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ).annotate({
            description: 'The Amazon Resource Name (ARN) of the replication set to update.',
          }),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description:
                'A token that ensures that the operation is called only once with the specified details.',
            }),
          ),
          deletionProtected: Schema.Boolean.annotate({
            description: 'Specifies if deletion protection is turned on or off in your account. ',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateDeletionProtectionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
