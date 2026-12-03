import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EeCreatePinResponseSchema,
  EeCreateTokenResponseSchema,
  EeOffersResponseSchema,
  EePlanListItemSchema,
  EePlansSchema,
  EeValidatePinResponseSchema,
} from '../components'

export const postEeMsisdn = os
  .route({
    method: 'POST',
    path: '/ee/msisdn',
    tags: ['ee'],
    description: 'Assigns a msisdn to a profile on ITV side.',
    successStatus: 201,
  })
  .input(
    z.object({
      lang: z.string().exactOptional(),
      eeProductId: z.string().meta({ description: 'Product id from /ee/offers' }),
      msisdn: z.string().meta({ description: 'The validated msisdn.' }),
      profileToken: z.string().meta({ description: 'The ITV profile token' }),
      trackingHeader: z.string().meta({ description: 'trackingHeader' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEeOffers = os
  .route({
    method: 'POST',
    path: '/ee/offers',
    tags: ['ee'],
    description:
      'Returns eligible partner specific offers for the querying partner for an EE MSISDN.\nThis call is supposed to be called after we have MSISDN accired.\nThis call should be followed by POST /ee/msisdn.\n',
    successDescription: 'The list of eligible offers value.',
  })
  .input(
    z.object({
      ff: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
      accessToken: z
        .string()
        .meta({ description: 'EE API authorization Token received from GET /ee/token/create.' }),
      msisdn: z.string().meta({ description: 'The msisdn.' }),
      trackingHeader: z.string().meta({ description: 'trackingHeader.' }).exactOptional(),
    }),
  )
  .output(EeOffersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEePin = os
  .route({
    method: 'POST',
    path: '/ee/pin',
    tags: ['ee'],
    description:
      'Validate PIN request created by calling POST /ee/pin This call is to validate MSISDN entered by a user not comming through EE network. This call should be called after PUT /ee/pin. This call should be followed by POST /ee/offers.',
    successDescription: 'The validation status - success.',
  })
  .input(
    z.object({
      ff: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
      accessToken: z
        .string()
        .meta({ description: 'EE API authorization Token received from GET /ee/token/create.' }),
      pin: z.string().meta({ description: 'The pin entered by a user. 6 digits' }),
      pinReference: z.string().meta({ description: 'The pinReference.' }),
      trackingHeader: z
        .string()
        .meta({
          description:
            'Tracking header to be able to search logs for a specific user requests. If not provided it will be generated. FE should store it for later user.',
        })
        .exactOptional(),
    }),
  )
  .output(EeValidatePinResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEePin = os
  .route({
    method: 'PUT',
    path: '/ee/pin',
    tags: ['ee'],
    description:
      'Creates a PIN request that will send an SMS to the given msisdn.\nThis call is to validate MSISDN entered by a user not comming through EE network.\nThis call should be followed by POST ee/pin.\n',
    successDescription: 'The PIN reference value.',
  })
  .input(
    z.object({
      ff: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
      accessToken: z
        .string()
        .meta({ description: 'EE API authorization Token received from GET /ee/token/create.' }),
      msisdn: z.string().meta({ description: 'The msisdn.' }),
      trackingHeader: z.string().meta({ description: 'trackingHeader' }).exactOptional(),
    }),
  )
  .output(EeCreatePinResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEePlans = os
  .route({
    method: 'GET',
    path: '/ee/plans',
    tags: ['ee'],
    description:
      'Returns all the plans available for EE flow including additional description data.',
    successDescription: 'List of available plans.',
  })
  .input(z.object({ lang: z.string().exactOptional() }))
  .output(EePlansSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEePlansId = os
  .route({
    method: 'GET',
    path: '/ee/plans/{id}',
    tags: ['ee'],
    description: 'Returns the plan description for EE flow including additional description data.',
    successDescription: 'List of available plans.',
  })
  .input(z.object({ id: z.string(), lang: z.string().exactOptional() }))
  .output(EePlanListItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEeTokenCreate = os
  .route({
    method: 'GET',
    path: '/ee/token/create',
    tags: ['ee'],
    description:
      'Returns a token for later calls to EE API. TTL is one hour. Recommended is FE refreshes this token before each call.',
    successDescription: 'The token.',
  })
  .output(EeCreateTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
