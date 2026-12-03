import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  NiResponseAsyncSchema,
  NiResponseJsonAdvancedRoamingUnknownSchema,
  NiResponseJsonAdvancedSyncSchema,
} from '../components'

const t = initTRPC.create()

export const advancedRouter = t.router({
  getAdvancedAsyncFormat: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xml']),
        callback: z.string(),
        number: z.string().regex(/^[0-9-+\(\)\s]*$/),
        country: z
          .string()
          .regex(/[A-Z]{2}/)
          .exactOptional(),
        cnam: z.boolean().default(false).exactOptional(),
        ip: z.string().exactOptional(),
      }),
    )
    .output(z.xor([NiResponseAsyncSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdvancedFormat: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xml']),
        real_time_data: z.boolean().exactOptional(),
        number: z.string().regex(/^[0-9-+\(\)\s]*$/),
        country: z
          .string()
          .regex(/[A-Z]{2}/)
          .exactOptional(),
        cnam: z.boolean().default(false).exactOptional(),
        ip: z.string().exactOptional(),
      }),
    )
    .output(z.xor([NiResponseJsonAdvancedSyncSchema, NiResponseJsonAdvancedRoamingUnknownSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
