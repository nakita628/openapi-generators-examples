import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  NetworkFeatureConfigRequestSchema,
  NetworkFeatureConfigSchema,
  NetworkFeatureConfigUpdatePartialSchema,
  NetworkFeatureConfigUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const networkFeatureConfigsRouter = t.router({
  getNetworkFeatureConfigs: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.array(v.string()), v.metadata({ examples: ['id1,id2,id3'] })),
          state: v.string(),
          state__is_not: v.string(),
          managing_account: v.string(),
          consuming_account: v.string(),
          external_ref: v.string(),
          type: v.literal('route_server'),
          service_config: v.string(),
          network_feature: v.string(),
        }),
      ),
    )
    .output(v.array(NetworkFeatureConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworkFeatureConfigs: t.procedure
    .input(NetworkFeatureConfigRequestSchema)
    .output(NetworkFeatureConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkFeatureConfigsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkFeatureConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworkFeatureConfigsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        body: NetworkFeatureConfigUpdateSchema,
      }),
    )
    .output(NetworkFeatureConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworkFeatureConfigsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkFeatureConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworkFeatureConfigsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        body: NetworkFeatureConfigUpdatePartialSchema,
      }),
    )
    .output(NetworkFeatureConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
