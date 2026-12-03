import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CancellationPolicySchema,
  CancellationRequestSchema,
  NetworkServiceChangeRequestSchema,
  NetworkServiceRequestPartialSchema,
  NetworkServiceRequestSchema,
  NetworkServiceSchema,
} from '../components'

const t = initTRPC.create()

export const networkServicesRouter = t.router({
  getNetworkServices: t.procedure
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
          pop: v.string(),
          product_offering: v.string(),
        }),
      ),
    )
    .output(v.array(NetworkServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworkServices: t.procedure
    .input(NetworkServiceRequestSchema)
    .output(NetworkServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkServicesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworkServicesId: t.procedure
    .input(
      v.object({ id: v.pipe(v.string(), v.description('')), body: NetworkServiceRequestSchema }),
    )
    .output(NetworkServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworkServicesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')), body: CancellationRequestSchema }))
    .output(NetworkServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworkServicesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        body: NetworkServiceRequestPartialSchema,
      }),
    )
    .output(NetworkServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkServicesIdCancellationPolicy: t.procedure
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
  getNetworkServicesIdChangeRequest: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkServiceChangeRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworkServicesIdChangeRequest: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        body: NetworkServiceChangeRequestSchema,
      }),
    )
    .output(NetworkServiceChangeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworkServicesIdChangeRequest: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkServiceChangeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
