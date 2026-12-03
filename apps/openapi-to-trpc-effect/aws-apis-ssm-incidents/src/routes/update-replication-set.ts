import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateReplicationSetActionSchema, UpdateReplicationSetOutputSchema } from '../components'

const t = initTRPC.create()

export const updateReplicationSetRouter = t.router({
  postUpdateReplicationSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.Array(UpdateReplicationSetActionSchema)
            .check(Schema.isBetweenLength(1, 1))
            .annotate({ description: 'An action to add or delete a Region.' }),
          arn: Schema.String.check(
            Schema.isPattern(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ).annotate({
            description: "The Amazon Resource Name (ARN) of the replication set you're updating.",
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateReplicationSetOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
