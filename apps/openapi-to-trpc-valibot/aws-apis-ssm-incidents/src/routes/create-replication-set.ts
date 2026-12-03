import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateReplicationSetOutputSchema,
  RegionMapInputValueSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const createReplicationSetRouter = t.router({
  postCreateReplicationSet: t.procedure
    .input(
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
            v.description(
              'A token that ensures that the operation is called only once with the specified details.',
            ),
          ),
        ),
        regions: v.pipe(
          v.record(v.string(), RegionMapInputValueSchema),
          v.description(
            'The Regions that Incident Manager replicates your data to. You can have up to three Regions in your replication set.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('A list of tags to add to the replication set.'),
          ),
        ),
      }),
    )
    .output(CreateReplicationSetOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
