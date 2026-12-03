import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeAvailabilityOptions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAvailabilityOptions',
    description:
      'Gets the availability options configured for a domain. By default, shows the configuration with any pending changes. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-availability-options.html" target="_blank">Configuring Availability Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/[a-z][a-z0-9\-]+/)
        .min(3)
        .max(28)
        .meta({
          description:
            'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        }),
      Deployed: z.stringbool().exactOptional(),
      Action: z.literal('DescribeAvailabilityOptions'),
      Version: z.literal('2013-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeAvailabilityOptions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeAvailabilityOptions',
    description:
      'Gets the availability options configured for a domain. By default, shows the configuration with any pending changes. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-availability-options.html" target="_blank">Configuring Availability Options</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DescribeAvailabilityOptions'),
      Version: z.literal('2013-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
