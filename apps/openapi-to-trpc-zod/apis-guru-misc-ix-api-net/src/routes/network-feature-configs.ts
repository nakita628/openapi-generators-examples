import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
        type: z.literal('route_server').exactOptional(),
        service_config: z.string().exactOptional(),
        network_feature: z.string().exactOptional(),
      }),
    )
    .output(z.array(NetworkFeatureConfigSchema))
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
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(NetworkFeatureConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNetworkFeatureConfigsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        body: NetworkFeatureConfigUpdateSchema,
      }),
    )
    .output(NetworkFeatureConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworkFeatureConfigsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(NetworkFeatureConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworkFeatureConfigsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        body: NetworkFeatureConfigUpdatePartialSchema,
      }),
    )
    .output(NetworkFeatureConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
