import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateReplicationSetOutputSchema,
  RegionMapInputValueSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const createReplicationSetRouter = t.router({
  postCreateReplicationSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          regions: Schema.Record(Schema.String, RegionMapInputValueSchema).annotate({
            description:
              'The Regions that Incident Manager replicates your data to. You can have up to three Regions in your replication set.',
          }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description: 'A list of tags to add to the replication set.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateReplicationSetOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
