import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListAttachedPoliciesResponseSchema } from '../components'

export const postAttachedPoliciesTarget = os
  .route({
    method: 'POST',
    path: '/attached-policies/{target}',
    description:
      '<p>Lists the policies attached to the specified thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListAttachedPolicies</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      target: type('string'),
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'marker?': type('string')
        .and(/[A-Za-z0-9+\/]+={0,2}/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(ListAttachedPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
