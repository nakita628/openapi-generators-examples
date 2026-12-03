import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        include: v.optional(v.array(v.string())),
        exclude: v.optional(v.array(v.string())),
      }),
    )
    .output(FindMetalGatewayById200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetalGatewaysId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        include: v.optional(v.array(v.string())),
        exclude: v.optional(v.array(v.string())),
      }),
    )
    .output(FindMetalGatewayById200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetalGatewaysIdBgpDynamicNeighbors: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        include: v.optional(v.array(v.string())),
        exclude: v.optional(v.array(v.string())),
      }),
    )
    .output(BgpDynamicNeighborListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetalGatewaysIdBgpDynamicNeighbors: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        include: v.optional(v.array(v.string())),
        exclude: v.optional(v.array(v.string())),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetalGatewaysIdIps: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        include: v.optional(v.array(v.string())),
        exclude: v.optional(v.array(v.string())),
      }),
    )
    .output(IPAssignmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetalGatewaysIdIps: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        include: v.optional(v.array(v.string())),
        exclude: v.optional(v.array(v.string())),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
