import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      exclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      exclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      exclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      exclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      bgp_neighbor_range: v.pipe(
        v.string(),
        v.description('Network range of the dynamic BGP neighbor in CIDR format'),
        v.metadata({ examples: ['192.168.1.0/25'] }),
      ),
      bgp_neighbor_asn: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ASN of the dynamic BGP neighbor'),
        v.metadata({ examples: [12345] }),
      ),
      tags: v.optional(v.array(v.string())),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      exclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      exclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      address: v.pipe(
        v.string(),
        v.description(
          "An IP address (or IP Address range) contained within one of the project's IP Reservations",
        ),
        v.metadata({ examples: ['147.75.234.8/31'] }),
      ),
      next_hop: v.pipe(
        v.pipe(v.string(), v.ipv4()),
        v.description("An IP address contained within the Metal Gateways' IP Reservation range."),
        v.metadata({ examples: ['192.168.12.13'] }),
      ),
      customdata: v.optional(
        v.pipe(v.any(), v.description('Optional User-defined JSON object value.')),
      ),
      tags: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Optional list of User-defined tags. Can be used by users to provide additional details or context regarding the purpose or usage of this resource.',
          ),
          v.metadata({ examples: [['NY', 'prod', 'public']] }),
        ),
      ),
    }),
  )
  .output(IPAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
