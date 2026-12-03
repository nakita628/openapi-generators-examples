import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          id: v.pipe(v.array(v.string()), v.metadata({ examples: ['id1,id2,id3'] })),
          state: v.string(),
          state__is_not: v.string(),
          managing_account: v.string(),
          consuming_account: v.string(),
          external_ref: v.string(),
          type: v.picklist(['exchange_lan', 'p2p_vc', 'p2mp_vc', 'mp2mp_vc', 'cloud_vc']),
          inner_vlan: v.pipe(v.number(), v.integer()),
          outer_vlan: v.pipe(v.number(), v.integer()),
          capacity: v.pipe(v.number(), v.integer()),
          network_service: v.string(),
          connection: v.string(),
          product_offering: v.string(),
        }),
      ),
    )
    .output(v.array(NetworkServiceConfigSchema))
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
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkServiceConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworkServiceConfigsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        body: NetworkServiceConfigUpdateSchema,
      }),
    )
    .output(NetworkServiceConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworkServiceConfigsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')), body: CancellationRequestSchema }))
    .output(NetworkServiceConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworkServiceConfigsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        body: NetworkServiceConfigUpdatePartialSchema,
      }),
    )
    .output(NetworkServiceConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkServiceConfigsIdCancellationPolicy: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        decommission_at: v.optional(v.string()),
      }),
    )
    .output(CancellationPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
