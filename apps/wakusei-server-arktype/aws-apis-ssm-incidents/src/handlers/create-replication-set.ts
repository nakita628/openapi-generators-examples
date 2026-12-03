import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'clientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'A token that ensures that the operation is called only once with the specified details.',
        ),
      regions: type({ '[string]': RegionMapInputValueSchema }).describe(
        'The Regions that Incident Manager replicates your data to. You can have up to three Regions in your replication set.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of tags to add to the replication set.',
      ),
    }),
  )
  .output(CreateReplicationSetOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
