import { os } from '@orpc/server'
import { type } from 'arktype'
import { BiddingFunctionSchema, ListBiddingFunctionsResponseSchema } from '../components'

export const postV1alphaNameActivate = os
  .route({
    method: 'POST',
    path: '/v1alpha/{name}:activate',
    tags: ['bidders'],
    description:
      'Activates an existing bidding function. An activated function is available for invocation for the server-side TURTLEDOVE simulations.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(BiddingFunctionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alphaNameArchive = os
  .route({
    method: 'POST',
    path: '/v1alpha/{name}:archive',
    tags: ['bidders'],
    description:
      'Archives an existing bidding function. An archived function will not be available for function invocation for the server-side TURTLEDOVE simulations unless it is activated.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(BiddingFunctionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1alphaParentBiddingFunctions = os
  .route({
    method: 'GET',
    path: '/v1alpha/{parent}/biddingFunctions',
    tags: ['bidders'],
    description: 'Lists the bidding functions that a bidder currently has registered.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(ListBiddingFunctionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1alphaParentBiddingFunctions = os
  .route({
    method: 'POST',
    path: '/v1alpha/{parent}/biddingFunctions',
    tags: ['bidders'],
    description: 'Creates a new bidding function.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'biddingFunction?': type('string').describe(
        'The raw Javascript source code of the bidding function.',
      ),
      'name?': type('string').describe(
        'The name of the bidding function that must follow the pattern: `bidders/{bidder_account_id}/biddingFunctions/{bidding_function_name}`.',
      ),
      'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'ARCHIVED'").describe(
        'Output only. The state of the bidding function.',
      ),
      'type?': type(
        "'FUNCTION_TYPE_UNSPECIFIED' | 'TURTLEDOVE_SIMULATION_BIDDING_FUNCTION' | 'FLEDGE_BIDDING_FUNCTION'",
      ).describe('The type of the bidding function to be created.'),
    }),
  )
  .output(BiddingFunctionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
