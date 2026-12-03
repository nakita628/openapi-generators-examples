import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteIndexField = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteIndexField',
    description:
      'Removes an <code><a>IndexField</a></code> from the search domain. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-index-fields.html" target="_blank">Configuring Index Fields</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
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
      IndexFieldName: v.pipe(
        v.string(),
        v.regex(/([a-z][a-z0-9_]*\*?|\*[a-z0-9_]*)/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      Action: v.literal('DeleteIndexField'),
      Version: v.literal('2013-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteIndexField = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteIndexField',
    description:
      'Removes an <code><a>IndexField</a></code> from the search domain. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-index-fields.html" target="_blank">Configuring Index Fields</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteIndexField'), Version: v.literal('2013-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
