import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateReplicationSetOutputSchema,
  RegionMapInputValueSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const createReplicationSetRouter = t.router({
  postCreateReplicationSet: t.procedure
    .input(
      z.object({
        clientToken: z
          .string()
          .min(0)
          .max(128)
          .meta({
            description:
              'A token that ensures that the operation is called only once with the specified details.',
          })
          .exactOptional(),
        regions: z
          .record(z.string(), RegionMapInputValueSchema)
          .meta({
            description:
              'The Regions that Incident Manager replicates your data to. You can have up to three Regions in your replication set.',
          }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'A list of tags to add to the replication set.' })
          .exactOptional(),
      }),
    )
    .output(CreateReplicationSetOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
