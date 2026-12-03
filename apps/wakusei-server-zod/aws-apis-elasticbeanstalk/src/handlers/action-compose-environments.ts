import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ApplicationName: z.string().min(1).max(100).exactOptional(),
      GroupName: z.string().min(1).max(19).exactOptional(),
      VersionLabels: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(VersionLabelSchema),
        )
        .exactOptional(),
      Action: z.literal('ComposeEnvironments'),
      Version: z.literal('2010-12-01'),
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
  .input(z.object({ Action: z.literal('ComposeEnvironments'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
