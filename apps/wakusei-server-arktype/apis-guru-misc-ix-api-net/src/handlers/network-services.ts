import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CancellationPolicySchema,
  NetworkServiceChangeRequestSchema,
  NetworkServiceRequestSchema,
  NetworkServiceSchema,
} from '../components'

export const getNetworkServices = os
  .route({
    method: 'GET',
    path: '/network-services',
    tags: ['network-services'],
    description: 'List available `NetworkService`s.',
    successDescription: 'List of: Polymorphic Network Services',
  })
  .input(
    type({
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'state?': type('string'),
      'state__is_not?': type('string'),
      'managing_account?': type('string'),
      'consuming_account?': type('string'),
      'external_ref?': type('string'),
      'type?': type("'exchange_lan' | 'p2p_vc' | 'p2mp_vc' | 'mp2mp_vc' | 'cloud_vc'"),
      'pop?': type('string'),
      'product_offering?': type('string'),
    }),
  )
  .output(type(NetworkServiceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworkServices = os
  .route({
    method: 'POST',
    path: '/network-services',
    tags: ['network-services'],
    description: 'Create a new network service',
    successStatus: 201,
    successDescription: 'Polymorphic Network Services',
  })
  .input(NetworkServiceRequestSchema)
  .output(NetworkServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworkServicesId = os
  .route({
    method: 'GET',
    path: '/network-services/{id}',
    tags: ['network-services'],
    description: 'Get a specific `network-service` by id.',
    successDescription: 'Polymorphic Network Services',
  })
  .input(type({ id: type('string').describe('') }))
  .output(NetworkServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putNetworkServicesId = os
  .route({
    method: 'PUT',
    path: '/network-services/{id}',
    tags: ['network-services'],
    description: 'Update a network service',
    successStatus: 202,
    successDescription: 'Polymorphic Network Services',
  })
  .input(type({ id: type('string').describe('') }))
  .output(NetworkServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNetworkServicesId = os
  .route({
    method: 'DELETE',
    path: '/network-services/{id}',
    tags: ['network-services'],
    description:
      'Request decomissioning of the network service.\n\nThe network service will enter the state of\n`decommission_requested`. The request will\ncascade to related network service and feature\nconfigs.\n\nAn *optional request body* can be provided to request\na specific service termination date.\n\nIf no date is given in the request body, it is assumed to\nbe the earliest possible date.\n\nPossible values for `decommission_at` can be queried\nthrough the `network_service_cancellation_policy_read`\noperation.\n\nThe response will contain the dates on which the\nchanges will be effected.',
    successStatus: 202,
    successDescription: 'Polymorphic Network Services',
  })
  .input(type({ id: type('string').describe('') }))
  .output(NetworkServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNetworkServicesId = os
  .route({
    method: 'PATCH',
    path: '/network-services/{id}',
    tags: ['network-services'],
    description: 'Partially update a network service',
    successStatus: 202,
    successDescription: 'Polymorphic Network Services',
  })
  .input(type({ id: type('string').describe('') }))
  .output(NetworkServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworkServicesIdCancellationPolicy = os
  .route({
    method: 'GET',
    path: '/network-services/{id}/cancellation-policy',
    tags: ['network-services'],
    description:
      'The cancellation-policy can be queried to answer\nthe questions:\n\nIf I cancel my service, *when will it be technically\ndecommissioned*?\nIf I cancel my service, *until what date will I be charged*?\n\nWhen the query parameter `decommision_at` is not provided\nit will provide the first possible cancellation date\nand charge period if cancelled at above date.\n\nThe granularity of the date field is a day, the start and end\nof which are to be interpreted by the IXP (some may use UTC,\nsome may use their local time zone).',
    successDescription: 'Cancellation Policy',
  })
  .input(type({ id: type('string').describe(''), 'decommission_at?': type('string') }))
  .output(CancellationPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworkServicesIdChangeRequest = os
  .route({
    method: 'GET',
    path: '/network-services/{id}/change-request',
    tags: ['network-services'],
    description: 'Get the change request.',
    successStatus: 202,
    successDescription: 'NetworkServiceChangeRequest',
  })
  .input(type({ id: type('string').describe('') }))
  .output(NetworkServiceChangeRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworkServicesIdChangeRequest = os
  .route({
    method: 'POST',
    path: '/network-services/{id}/change-request',
    tags: ['network-services'],
    description:
      "Request a change to the network service.\n\nA participant in a network service of type\n`p2p_vc` can issue a change request, expressing a\ndesired change in the capacity.\nThe change is accepted when all sides have configured\nthe network service configs with the new bandwidth.\nThese changes can sometimes require a change of the\nproduct offering.\nThe product offering may only differ in regards to\nbandwidth.\n\nThe network service will change it's state from `production`\ninto `production_change_pending`.\n\nOnly one change request may be issued at a time.",
    successStatus: 202,
    successDescription: 'NetworkServiceChangeRequest',
  })
  .input(type({ id: type('string').describe('') }))
  .output(NetworkServiceChangeRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNetworkServicesIdChangeRequest = os
  .route({
    method: 'DELETE',
    path: '/network-services/{id}/change-request',
    tags: ['network-services'],
    description: 'Retract or reject a change to the network service.',
    successStatus: 202,
    successDescription: 'NetworkServiceChangeRequest',
  })
  .input(type({ id: type('string').describe('') }))
  .output(NetworkServiceChangeRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
