import { oc } from '@orpc/contract'
import * as z from 'zod'
import { RateLimitsResponseSchema } from './components'

export const contract = {
  getRateLimit: oc
    .route({
      method: 'GET',
      path: '/rate_limit/',
      tags: ['rate_limit'],
      description:
        'This method retrieves the call limit and utilization data for an application. The data is retrieved for all RESTful APIs and the legacy Trading API.  <br><br>The response from <b>getRateLimits</b> includes a list of the applicable resources and the "call limit", or quota, that is set for each resource. In addition to quota information, the response also includes the number of remaining calls available before the limit is reached, the time remaining before the quota resets, and the length of the "time window" to which the quota applies.  <br><br>By default, this method returns utilization data for all RESTful API and the legacy Trading API resources. Use the <b>api_name</b> and <b>api_context</b> query parameters to filter the response to only the desired APIs.  <br><br>For more on call limits, see <a href="https://developer.ebay.com/support/app-check " target="_blank">Compatible Application Check</a>.',
    })
    .input(
      z.object({ api_context: z.string().exactOptional(), api_name: z.string().exactOptional() }),
    )
    .output(RateLimitsResponseSchema),
  getUserRateLimit: oc
    .route({
      method: 'GET',
      path: '/user_rate_limit/',
      tags: ['user_rate_limit'],
      description:
        'This method retrieves the call limit and utilization data for an application user. The call-limit data is returned for all RESTful APIs and the legacy Trading API that limit calls on a per-user basis.  <br><br>The response from <b>getUserRateLimits</b> includes a list of the applicable resources and the "call limit", or quota, that is set for each resource. In addition to quota information, the response also includes the number of remaining calls available before the limit is reached, the time remaining before the quota resets, and the length of the "time window" to which the quota applies.  <br><br>By default, this method returns utilization data for all RESTful APIs resources and the legacy Trading API calls that limit request access by user. Use the <b>api_name</b> and <b>api_context</b> query parameters to filter the response to only the desired APIs.  <br><br>For more on call limits, see <a href="https://developer.ebay.com/support/app-check " target="_blank">Compatible Application Check</a>.',
    })
    .input(
      z.object({ api_context: z.string().exactOptional(), api_name: z.string().exactOptional() }),
    )
    .output(RateLimitsResponseSchema),
}
