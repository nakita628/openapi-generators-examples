import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  VrfIpReservationListSchema,
  VrfIpReservationSchema,
  VrfRouteListSchema,
  VrfRouteSchema,
  VrfSchema,
} from '../components'

const t = initTRPC.create()

export const vrfsRouter = t.router({
  getVrfsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(VrfSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVrfsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        bgp_dynamic_neighbors_enabled: z
          .boolean()
          .meta({ description: 'Toggle to enable the dynamic bgp neighbors feature on the VRF' })
          .exactOptional(),
        bgp_dynamic_neighbors_export_route_map: z
          .boolean()
          .meta({ description: 'Toggle to export the VRF route-map to the dynamic bgp neighbors' })
          .exactOptional(),
        bgp_dynamic_neighbors_bfd_enabled: z
          .boolean()
          .meta({ description: 'Toggle BFD on dynamic bgp neighbors sessions' })
          .exactOptional(),
        description: z.string().exactOptional(),
        ip_ranges: z
          .array(z.string())
          .meta({
            description:
              'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits. Adding a new CIDR address to the list will result in the creation of a new IP Range for this VRF. Removal of an existing CIDR address from the list will result in the deletion of an existing IP Range for this VRF. Deleting an IP Range will result in the deletion of any VRF IP Reservations contained within the IP Range, as well as the VRF IP Reservation\\\'s associated Metal Gateways or Virtual Circuits. If you do not wish to add or remove IP Ranges, either include the full existing list of IP Ranges in the update request, or do not specify the `ip_ranges` field in the update request. Specifying a value of `[]` will remove all existing IP Ranges from the VRF.',
          })
          .exactOptional(),
        local_asn: z
          .int32()
          .meta({
            description:
              "The new `local_asn` value for the VRF. This field cannot be updated when there are active Interconnection Virtual Circuits associated to the VRF, or if any of the VLANs of the VRF's metal gateway has been assigned on an instance.",
          })
          .exactOptional(),
        name: z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(VrfSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVrfsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVrfsIdIps: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(VrfIpReservationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVrfsVrfIdIpsId: t.procedure
    .input(
      z.object({
        vrf_id: z.uuid(),
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(VrfIpReservationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVrfsIdRoutes: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(VrfRouteListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVrfsIdRoutes: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        prefix: z
          .string()
          .meta({
            description:
              'The IPv4 prefix for the route, in CIDR-style notation. For a static default route, this will always be "0.0.0.0/0"',
            examples: ['0.0.0.0/0'],
          }),
        next_hop: z
          .ipv4()
          .meta({
            description: 'The IPv4 address within the VRF of the host that will handle this route',
            examples: ['192.168.1.254'],
          }),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(VrfRouteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
