import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      lang: v.optional(v.string()),
      eeProductId: v.pipe(v.string(), v.description('Product id from /ee/offers')),
      msisdn: v.pipe(v.string(), v.description('The validated msisdn.')),
      profileToken: v.pipe(v.string(), v.description('The ITV profile token')),
      trackingHeader: v.pipe(v.string(), v.description('trackingHeader')),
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
    v.object({
      ff: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
      ),
      lang: v.optional(v.string()),
      accessToken: v.pipe(
        v.string(),
        v.description('EE API authorization Token received from GET /ee/token/create.'),
      ),
      msisdn: v.pipe(v.string(), v.description('The msisdn.')),
      trackingHeader: v.optional(v.pipe(v.string(), v.description('trackingHeader.'))),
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
    v.object({
      ff: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
      ),
      lang: v.optional(v.string()),
      accessToken: v.pipe(
        v.string(),
        v.description('EE API authorization Token received from GET /ee/token/create.'),
      ),
      pin: v.pipe(v.string(), v.description('The pin entered by a user. 6 digits')),
      pinReference: v.pipe(v.string(), v.description('The pinReference.')),
      trackingHeader: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Tracking header to be able to search logs for a specific user requests. If not provided it will be generated. FE should store it for later user.',
          ),
        ),
      ),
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
    v.object({
      ff: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
      ),
      lang: v.optional(v.string()),
      accessToken: v.pipe(
        v.string(),
        v.description('EE API authorization Token received from GET /ee/token/create.'),
      ),
      msisdn: v.pipe(v.string(), v.description('The msisdn.')),
      trackingHeader: v.optional(v.pipe(v.string(), v.description('trackingHeader'))),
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
  .input(v.object({ lang: v.optional(v.string()) }))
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
  .input(v.object({ id: v.string(), lang: v.optional(v.string()) }))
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
