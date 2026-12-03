import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateReplicationSetOutputSchema,
  RegionMapInputValueSchema,
  TagValueSchema,
} from '../components'

export const postCreateReplicationSet = os
  .route({
    method: 'POST',
    path: '/createReplicationSet',
    description:
      'A replication set replicates and encrypts your data to the provided Regions with the provided KMS key. ',
    successStatus: 201,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
