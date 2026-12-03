import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CancellationPolicySchema,
  CancellationRequestSchema,
  NetworkServiceConfigRequestSchema,
  NetworkServiceConfigSchema,
  NetworkServiceConfigUpdatePartialSchema,
  NetworkServiceConfigUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const networkServiceConfigsRouter = t.router({
  getNetworkServiceConfigs: t.procedure
    .input(
      z.object({
        id: z
          .array(z.string())
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        state: z.string().exactOptional(),
        state__is_not: z.string().exactOptional(),
        managing_account: z.string().exactOptional(),
        consuming_account: z.string().exactOptional(),
        external_ref: z.string().exactOptional(),
        type: z.enum(['exchange_lan', 'p2p_vc', 'p2mp_vc', 'mp2mp_vc', 'cloud_vc']).exactOptional(),
        inner_vlan: z.int().exactOptional(),
        outer_vlan: z.int().exactOptional(),
        capacity: z.int().exactOptional(),
        network_service: z.string().exactOptional(),
        connection: z.string().exactOptional(),
        product_offering: z.string().exactOptional(),
      }),
    )
    .output(z.array(NetworkServiceConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworkServiceConfigs: t.procedure
    .input(NetworkServiceConfigRequestSchema)
    .output(NetworkServiceConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkServiceConfigsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(NetworkServiceConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworkServiceConfigsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        body: NetworkServiceConfigUpdateSchema,
      }),
    )
    .output(NetworkServiceConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworkServiceConfigsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }), body: CancellationRequestSchema }))
    .output(NetworkServiceConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworkServiceConfigsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        body: NetworkServiceConfigUpdatePartialSchema,
      }),
    )
    .output(NetworkServiceConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkServiceConfigsIdCancellationPolicy: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        decommission_at: z.string().exactOptional(),
      }),
    )
    .output(CancellationPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
