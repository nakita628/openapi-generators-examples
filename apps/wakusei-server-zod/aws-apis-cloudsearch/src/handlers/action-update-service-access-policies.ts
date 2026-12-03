import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionUpdateServiceAccessPolicies = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateServiceAccessPolicies',
    description:
      'Configures the access rules that control access to the domain\'s document and search endpoints. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank"> Configuring Access for an Amazon CloudSearch Domain</a>.',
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
      AccessPolicies: z
        .string()
        .meta({
          description:
            'Access rules for a domain\'s document or search service endpoints. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank">Configuring Access for a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>. The maximum size of a policy document is 100 KB.',
        }),
      Action: z.literal('UpdateServiceAccessPolicies'),
      Version: z.literal('2013-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateServiceAccessPolicies = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateServiceAccessPolicies',
    description:
      'Configures the access rules that control access to the domain\'s document and search endpoints. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank"> Configuring Access for an Amazon CloudSearch Domain</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('UpdateServiceAccessPolicies'),
      Version: z.literal('2013-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
