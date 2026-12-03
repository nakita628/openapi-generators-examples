import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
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
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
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
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      biddingFunction: z
        .string()
        .meta({ description: 'The raw Javascript source code of the bidding function.' })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name of the bidding function that must follow the pattern: `bidders/{bidder_account_id}/biddingFunctions/{bidding_function_name}`.',
        })
        .exactOptional(),
      state: z
        .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED'])
        .meta({ description: 'Output only. The state of the bidding function.', readOnly: true })
        .exactOptional(),
      type: z
        .enum([
          'FUNCTION_TYPE_UNSPECIFIED',
          'TURTLEDOVE_SIMULATION_BIDDING_FUNCTION',
          'FLEDGE_BIDDING_FUNCTION',
        ])
        .meta({ description: 'The type of the bidding function to be created.' })
        .exactOptional(),
    }),
  )
  .output(BiddingFunctionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
