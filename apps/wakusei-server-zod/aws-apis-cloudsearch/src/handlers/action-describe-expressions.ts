import { os } from '@orpc/server'
import * as z from 'zod'
import { StandardNameSchema } from '../components'

export const getActionDescribeExpressions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeExpressions',
    description:
      'Gets the expressions configured for the search domain. Can be limited to specific expressions by name. By default, shows all expressions and includes any pending changes to the configuration. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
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
      ExpressionNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StandardNameSchema),
        )
        .exactOptional(),
      Deployed: z.stringbool().exactOptional(),
      Action: z.literal('DescribeExpressions'),
      Version: z.literal('2013-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeExpressions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeExpressions',
    description:
      'Gets the expressions configured for the search domain. Can be limited to specific expressions by name. By default, shows all expressions and includes any pending changes to the configuration. Set the <code>Deployed</code> option to <code>true</code> to show the active configuration and exclude pending changes. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-expressions.html" target="_blank">Configuring Expressions</a> in the <i>Amazon CloudSearch Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DescribeExpressions'), Version: z.literal('2013-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
