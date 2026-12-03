import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  VrfIpReservationListSchema,
  VrfIpReservationSchema,
  VrfRouteListSchema,
  VrfRouteSchema,
  VrfSchema,
} from '../components'

export const getVrfsId = os
  .route({
    method: 'GET',
    path: '/vrfs/{id}',
    tags: ['VRFs'],
    summary: 'Retrieve a VRF',
    description: 'Returns a single VRF resource',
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
  .output(VrfSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVrfsId = os
  .route({
    method: 'PUT',
    path: '/vrfs/{id}',
    tags: ['VRFs'],
    summary: 'Update the VRF',
    description: 'Updates the VRF.',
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
      bgp_dynamic_neighbors_enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Toggle to enable the dynamic bgp neighbors feature on the VRF'),
        ),
      ),
      bgp_dynamic_neighbors_export_route_map: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Toggle to export the VRF route-map to the dynamic bgp neighbors'),
        ),
      ),
      bgp_dynamic_neighbors_bfd_enabled: v.optional(
        v.pipe(v.boolean(), v.description('Toggle BFD on dynamic bgp neighbors sessions')),
      ),
      description: v.optional(v.string()),
      ip_ranges: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits. Adding a new CIDR address to the list will result in the creation of a new IP Range for this VRF. Removal of an existing CIDR address from the list will result in the deletion of an existing IP Range for this VRF. Deleting an IP Range will result in the deletion of any VRF IP Reservations contained within the IP Range, as well as the VRF IP Reservation\\\'s associated Metal Gateways or Virtual Circuits. If you do not wish to add or remove IP Ranges, either include the full existing list of IP Ranges in the update request, or do not specify the `ip_ranges` field in the update request. Specifying a value of `[]` will remove all existing IP Ranges from the VRF.',
          ),
        ),
      ),
      local_asn: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "The new `local_asn` value for the VRF. This field cannot be updated when there are active Interconnection Virtual Circuits associated to the VRF, or if any of the VLANs of the VRF's metal gateway has been assigned on an instance.",
          ),
        ),
      ),
      name: v.optional(v.string()),
      tags: v.optional(v.array(v.string())),
    }),
  )
  .output(VrfSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVrfsId = os
  .route({
    method: 'DELETE',
    path: '/vrfs/{id}',
    tags: ['VRFs'],
    summary: 'Delete the VRF',
    description: 'Deletes the VRF',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVrfsIdIps = os
  .route({
    method: 'GET',
    path: '/vrfs/{id}/ips',
    tags: ['VRFs'],
    summary: 'Retrieve all VRF IP Reservations in the VRF',
    description: 'Returns the list of VRF IP Reservations for the VRF.',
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
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      exclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(VrfIpReservationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVrfsVrfIdIpsId = os
  .route({
    method: 'GET',
    path: '/vrfs/{vrf_id}/ips/{id}',
    tags: ['VRFs'],
    summary: 'Retrieve all VRF IP Reservations in the VRF',
    description: 'Returns the IP Reservation for the VRF.',
    successDescription: 'ok',
  })
  .input(
    v.object({
      vrf_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      exclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(VrfIpReservationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVrfsIdRoutes = os
  .route({
    method: 'GET',
    path: '/vrfs/{id}/routes',
    tags: ['VRFs'],
    summary: 'Retrieve all routes in the VRF',
    description: 'Returns the list of routes for the VRF',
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
  .output(VrfRouteListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVrfsIdRoutes = os
  .route({
    method: 'POST',
    path: '/vrfs/{id}/routes',
    tags: ['VRFs'],
    summary: 'Create a VRF route',
    description:
      'Create a route in a VRF. Currently only static default routes are supported.\n\nNotice: VRFs are a test feature currently under active development, and only available to certain users. Please contact Customer Success for more information.\n',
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
      prefix: v.pipe(
        v.string(),
        v.description(
          'The IPv4 prefix for the route, in CIDR-style notation. For a static default route, this will always be "0.0.0.0/0"',
        ),
        v.metadata({ examples: ['0.0.0.0/0'] }),
      ),
      next_hop: v.pipe(
        v.pipe(v.string(), v.ipv4()),
        v.description('The IPv4 address within the VRF of the host that will handle this route'),
        v.metadata({ examples: ['192.168.1.254'] }),
      ),
      tags: v.optional(v.array(v.string())),
    }),
  )
  .output(VrfRouteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
