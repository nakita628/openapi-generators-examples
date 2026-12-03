import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteDomain = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDomain',
    description:
      'Permanently deletes a search domain and all of its data. Once a domain has been deleted, it cannot be recovered. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/deleting-domains.html" target="_blank">Deleting a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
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
      Action: type("'DeleteDomain'"),
      Version: type("'2013-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDomain = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDomain',
    description:
      'Permanently deletes a search domain and all of its data. Once a domain has been deleted, it cannot be recovered. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/deleting-domains.html" target="_blank">Deleting a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteDomain'"), Version: type("'2013-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
