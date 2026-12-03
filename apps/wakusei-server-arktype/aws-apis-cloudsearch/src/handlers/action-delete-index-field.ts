import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteIndexField = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteIndexField',
    description:
      'Removes an <code><a>IndexField</a></code> from the search domain. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-index-fields.html" target="_blank">Configuring Index Fields</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      IndexFieldName: type('string')
        .and(/([a-z][a-z0-9_]*\*?|\*[a-z0-9_]*)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Action: type("'DeleteIndexField'"),
      Version: type("'2013-01-01'"),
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
  .input(type({ Action: type("'DeleteIndexField'"), Version: type("'2013-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
