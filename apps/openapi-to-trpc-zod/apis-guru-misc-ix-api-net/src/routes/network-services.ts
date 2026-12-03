import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
        pop: z.string().exactOptional(),
        product_offering: z.string().exactOptional(),
      }),
    )
    .output(z.array(NetworkServiceSchema))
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
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(NetworkServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworkServicesId: t.procedure
    .input(
      z.object({ id: z.string().meta({ description: '' }), body: NetworkServiceRequestSchema }),
    )
    .output(NetworkServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworkServicesId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }), body: CancellationRequestSchema }))
    .output(NetworkServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworkServicesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        body: NetworkServiceRequestPartialSchema,
      }),
    )
    .output(NetworkServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkServicesIdCancellationPolicy: t.procedure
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
  getNetworkServicesIdChangeRequest: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(NetworkServiceChangeRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworkServicesIdChangeRequest: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        body: NetworkServiceChangeRequestSchema,
      }),
    )
    .output(NetworkServiceChangeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworkServicesIdChangeRequest: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(NetworkServiceChangeRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
