import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteExpression = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteExpression',
    description:
      'Removes an <code><a>Expression</a></code> from the search domain. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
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
      ExpressionName: type('string')
        .and(/[a-z][a-z0-9_]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
        ),
      Action: type("'DeleteExpression'"),
      Version: type("'2013-01-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteExpression = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteExpression',
    description:
      'Removes an <code><a>Expression</a></code> from the search domain. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteExpression'"), Version: type("'2013-01-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
