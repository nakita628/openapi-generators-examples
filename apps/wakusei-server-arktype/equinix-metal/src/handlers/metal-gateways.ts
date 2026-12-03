import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BgpDynamicNeighborListSchema,
  BgpDynamicNeighborSchema,
  FindMetalGatewayById200ResponseSchema,
  IPAssignmentListSchema,
  IPAssignmentSchema,
} from '../components'

export const getMetalGatewaysId = os
  .route({
    method: 'GET',
    path: '/metal-gateways/{id}',
    tags: ['MetalGateways'],
    summary: 'Returns the metal gateway',
    description: 'Returns a specific metal gateway',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(FindMetalGatewayById200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMetalGatewaysId = os
  .route({
    method: 'DELETE',
    path: '/metal-gateways/{id}',
    tags: ['MetalGateways'],
    summary: 'Deletes the metal gateway',
    description:
      'Deletes a metal gateway and any elastic IP assignments associated with this metal gateway.',
    successStatus: 202,
    successDescription: 'accepted',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(FindMetalGatewayById200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetalGatewaysIdBgpDynamicNeighbors = os
  .route({
    method: 'GET',
    path: '/metal-gateways/{id}/bgp-dynamic-neighbors',
    tags: ['VRFs'],
    summary: 'List BGP Dynamic Neighbors',
    description: 'Returns the list of VRF BGP Dynamic Neighbors for this Metal Gateway',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(BgpDynamicNeighborListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetalGatewaysIdBgpDynamicNeighbors = os
  .route({
    method: 'POST',
    path: '/metal-gateways/{id}/bgp-dynamic-neighbors',
    tags: ['VRFs'],
    summary: 'Create a VRF BGP Dynamic Neighbor range',
    description:
      'Create a VRF BGP Dynamic Neighbor range.\n\nBGP Dynamic Neighbor records are limited to 2 per Virtual Network.\n\nNotice: VRFs are a test feature currently under active development, and only available to certain users. Please contact Customer Success for more information.\n',
    successStatus: 201,
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      bgp_neighbor_range: type('string').describe(
        'Network range of the dynamic BGP neighbor in CIDR format',
      ),
      bgp_neighbor_asn: type('number.integer').describe('The ASN of the dynamic BGP neighbor'),
      'tags?': type('string[]'),
    }),
  )
  .output(BgpDynamicNeighborSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetalGatewaysIdIps = os
  .route({
    method: 'GET',
    path: '/metal-gateways/{id}/ips',
    tags: ['MetalGateways'],
    summary: 'List Metal Gateway Elastic IPs',
    description: 'Returns the list of Elastic IPs assigned to this Metal Gateway',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(IPAssignmentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetalGatewaysIdIps = os
  .route({
    method: 'POST',
    path: '/metal-gateways/{id}/ips',
    tags: ['MetalGateways'],
    summary: 'Create a Metal Gateway Elastic IP',
    description:
      'Create a new Elastic IP on this Metal Gateway.\n\nAssign an IPv4 range as an elastic IP to the Metal Gateway, with a specified next-hop address contained within the Metal Gateway.\n\nNotice: Elastic IPs on Metal Gateways are a test feature currently under active development, and only available to certain users. Please contact Customer Success for more information.\n',
    successStatus: 201,
  })
  .input(
    type({
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      address: type('string').describe(
        "An IP address (or IP Address range) contained within one of the project's IP Reservations",
      ),
      next_hop: type('string.ip.v4').describe(
        "An IP address contained within the Metal Gateways' IP Reservation range.",
      ),
      'customdata?': type('unknown').describe('Optional User-defined JSON object value.'),
      'tags?': type('string[]').describe(
        'Optional list of User-defined tags. Can be used by users to provide additional details or context regarding the purpose or usage of this resource.',
      ),
    }),
  )
  .output(IPAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
