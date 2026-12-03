import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CdmaSchema,
  ClientInfoSchema,
  GsmSchema,
  LteSchema,
  PositionLocateSchema,
  TdscdmaSchema,
  WcdmaSchema,
  WlanLocateSchema,
} from '../components'

const t = initTRPC.create()

export const locateRouter = t.router({
  postLocate: t.procedure
    .input(
      z.object({
        confidence: z.int().min(50).max(99).default(68).exactOptional(),
        fallback: z.array(z.enum(['any', 'area', 'singleWifi'])).exactOptional(),
        desired: z.array(z.literal('altitude')).exactOptional(),
        required: z.array(z.literal('altitude')).exactOptional(),
        cdma: z
          .array(CdmaSchema)
          .min(1)
          .max(16)
          .meta({ description: 'CDMA cells (CDMA2000)' })
          .exactOptional(),
        client: ClientInfoSchema.exactOptional(),
        gsm: z
          .array(GsmSchema)
          .min(1)
          .max(16)
          .meta({ description: 'GSM cells (GERAN)' })
          .exactOptional(),
        lte: z
          .array(LteSchema)
          .min(1)
          .max(16)
          .meta({ description: 'LTE cells (E-UTRA, 4G)' })
          .exactOptional(),
        tdscdma: z
          .array(TdscdmaSchema)
          .min(1)
          .max(16)
          .meta({ description: 'TD-SCDMA cells (UTRA-TDD, 3G UMTS TDD)' })
          .exactOptional(),
        wcdma: z
          .array(WcdmaSchema)
          .min(1)
          .max(16)
          .meta({ description: 'WCDMA cells (UTRA-FDD, 3G UMTS)' })
          .exactOptional(),
        wlan: z
          .array(WlanLocateSchema)
          .min(1)
          .max(256)
          .meta({
            description:
              'WLAN access positions. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell. Alternatively, you can allow fallbacks to less accurate single WLAN AP location estimates by using the setting `fallback=singleWifi`.\n',
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({ location: PositionLocateSchema })
        .meta({ description: 'Object wrapper for the response to a location request.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
