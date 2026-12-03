import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionIndexDocuments = os
  .route({
    method: 'GET',
    path: '/#Action=IndexDocuments',
    description:
      'Tells the search domain to start indexing its documents using the latest indexing options. This operation must be invoked to activate options whose <a>OptionStatus</a> is <code>RequiresIndexDocuments</code>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DomainName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-z][a-z0-9\-]+/), v.minCodePoints(3), v.maxCodePoints(28)),
        v.description(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      ),
      Action: v.literal('IndexDocuments'),
      Version: v.literal('2013-01-01'),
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
  .input(v.object({ Action: v.literal('IndexDocuments'), Version: v.literal('2013-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
