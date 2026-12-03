import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteEnvironmentConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteEnvironmentConfiguration',
    description:
      '<p>Deletes the draft configuration associated with the running environment.</p> <p>Updating a running environment with any configuration changes creates a draft configuration set. You can get the draft configuration using <a>DescribeConfigurationSettings</a> while the update is in progress or if the update fails. The <code>DeploymentStatus</code> for the draft configuration indicates whether the deployment is in process or has failed. The draft configuration remains in existence until it is deleted with this action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ApplicationName: z.string().min(1).max(100),
      EnvironmentName: z.string().min(4).max(40),
      Action: z.literal('DeleteEnvironmentConfiguration'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteEnvironmentConfiguration = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteEnvironmentConfiguration',
    description:
      '<p>Deletes the draft configuration associated with the running environment.</p> <p>Updating a running environment with any configuration changes creates a draft configuration set. You can get the draft configuration using <a>DescribeConfigurationSettings</a> while the update is in progress or if the update fails. The <code>DeploymentStatus</code> for the draft configuration indicates whether the deployment is in process or has failed. The draft configuration remains in existence until it is deleted with this action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteEnvironmentConfiguration'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
