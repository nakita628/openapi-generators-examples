import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MobileOperatorNetworkSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const mobileOperatorNetworksRouter = t.router({
  getMobileOperatorNetworks: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        'filter[name][starts_with]': z
          .string()
          .meta({ examples: ['AT'] })
          .exactOptional(),
        'filter[name][contains]': z
          .string()
          .meta({ examples: ['T&T'] })
          .exactOptional(),
        'filter[name][ends_with]': z
          .string()
          .meta({ examples: ['T'] })
          .exactOptional(),
        'filter[country_code]': z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        'filter[mcc]': z
          .string()
          .meta({ examples: ['310'] })
          .exactOptional(),
        'filter[mnc]': z
          .string()
          .meta({ examples: ['410'] })
          .exactOptional(),
        'filter[tadig]': z
          .string()
          .meta({ examples: ['USACG'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(MobileOperatorNetworkSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
