import { os } from '@orpc/server'
import * as v from 'valibot'
import { VersionLabelSchema } from '../components'

export const getActionComposeEnvironments = os
  .route({
    method: 'GET',
    path: '/#Action=ComposeEnvironments',
    description:
      'Create or update a group of environments that each run a separate component of a single application. Takes a list of version labels that specify application source bundles for each of the environments to create or update. The name of each environment and other required information must be included in the source bundles in an environment manifest named <code>env.yaml</code>. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-mgmt-compose.html">Compose Environments</a> for details.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
      GroupName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))),
      VersionLabels: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(VersionLabelSchema),
        ),
      ),
      Action: v.literal('ComposeEnvironments'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionComposeEnvironments = os
  .route({
    method: 'POST',
    path: '/#Action=ComposeEnvironments',
    description:
      'Create or update a group of environments that each run a separate component of a single application. Takes a list of version labels that specify application source bundles for each of the environments to create or update. The name of each environment and other required information must be included in the source bundles in an environment manifest named <code>env.yaml</code>. See <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environment-mgmt-compose.html">Compose Environments</a> for details.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ComposeEnvironments'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
