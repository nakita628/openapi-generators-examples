import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BgpDynamicNeighborListSchema,
  BgpDynamicNeighborSchema,
  FindMetalGatewayById200ResponseSchema,
  IPAssignmentListSchema,
  IPAssignmentSchema,
} from '../components'

const t = initTRPC.create()

export const metalGatewaysRouter = t.router({
  getMetalGatewaysId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(FindMetalGatewayById200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetalGatewaysId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(FindMetalGatewayById200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetalGatewaysIdBgpDynamicNeighbors: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(BgpDynamicNeighborListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetalGatewaysIdBgpDynamicNeighbors: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetalGatewaysIdIps: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(IPAssignmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetalGatewaysIdIps: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
