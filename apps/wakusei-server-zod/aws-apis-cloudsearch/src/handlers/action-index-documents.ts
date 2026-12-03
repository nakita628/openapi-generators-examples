import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionIndexDocuments = os
  .route({
    method: 'GET',
    path: '/#Action=IndexDocuments',
    description:
      'Tells the search domain to start indexing its documents using the latest indexing options. This operation must be invoked to activate options whose <a>OptionStatus</a> is <code>RequiresIndexDocuments</code>.',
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
      Action: z.literal('IndexDocuments'),
      Version: z.literal('2013-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionIndexDocuments = os
  .route({
    method: 'POST',
    path: '/#Action=IndexDocuments',
    description:
      'Tells the search domain to start indexing its documents using the latest indexing options. This operation must be invoked to activate options whose <a>OptionStatus</a> is <code>RequiresIndexDocuments</code>.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('IndexDocuments'), Version: z.literal('2013-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
