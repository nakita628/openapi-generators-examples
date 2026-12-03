import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      bgp_neighbor_range: z
        .string()
        .meta({
          description: 'Network range of the dynamic BGP neighbor in CIDR format',
          examples: ['192.168.1.0/25'],
        }),
      bgp_neighbor_asn: z
        .int()
        .meta({ description: 'The ASN of the dynamic BGP neighbor', examples: [12345] }),
      tags: z.array(z.string()).exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      address: z
        .string()
        .meta({
          description:
            "An IP address (or IP Address range) contained within one of the project's IP Reservations",
          examples: ['147.75.234.8/31'],
        }),
      next_hop: z
        .ipv4()
        .meta({
          description: "An IP address contained within the Metal Gateways' IP Reservation range.",
          examples: ['192.168.12.13'],
        }),
      customdata: z
        .any()
        .meta({ description: 'Optional User-defined JSON object value.' })
        .exactOptional(),
      tags: z
        .array(z.string())
        .meta({
          description:
            'Optional list of User-defined tags. Can be used by users to provide additional details or context regarding the purpose or usage of this resource.',
          examples: [['NY', 'prod', 'public']],
        })
        .exactOptional(),
    }),
  )
  .output(IPAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
