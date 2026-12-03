import { os } from '@orpc/server'
import { type } from 'arktype'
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
      'bgp_dynamic_neighbors_enabled?': type('boolean').describe(
        'Toggle to enable the dynamic bgp neighbors feature on the VRF',
      ),
      'bgp_dynamic_neighbors_export_route_map?': type('boolean').describe(
        'Toggle to export the VRF route-map to the dynamic bgp neighbors',
      ),
      'bgp_dynamic_neighbors_bfd_enabled?': type('boolean').describe(
        'Toggle BFD on dynamic bgp neighbors sessions',
      ),
      'description?': type('string'),
      'ip_ranges?': type('string[]').describe(
        'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits. Adding a new CIDR address to the list will result in the creation of a new IP Range for this VRF. Removal of an existing CIDR address from the list will result in the deletion of an existing IP Range for this VRF. Deleting an IP Range will result in the deletion of any VRF IP Reservations contained within the IP Range, as well as the VRF IP Reservation\\\'s associated Metal Gateways or Virtual Circuits. If you do not wish to add or remove IP Ranges, either include the full existing list of IP Ranges in the update request, or do not specify the `ip_ranges` field in the update request. Specifying a value of `[]` will remove all existing IP Ranges from the VRF.',
      ),
      'local_asn?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        "The new `local_asn` value for the VRF. This field cannot be updated when there are active Interconnection Virtual Circuits associated to the VRF, or if any of the VLANs of the VRF's metal gateway has been assigned on an instance.",
      ),
      'name?': type('string'),
      'tags?': type('string[]'),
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      vrf_id: type('string.uuid'),
      id: type('string.uuid'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
      prefix: type('string').describe(
        'The IPv4 prefix for the route, in CIDR-style notation. For a static default route, this will always be "0.0.0.0/0"',
      ),
      next_hop: type('string.ip.v4').describe(
        'The IPv4 address within the VRF of the host that will handle this route',
      ),
      'tags?': type('string[]'),
    }),
  )
  .output(VrfRouteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
