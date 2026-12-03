import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        confidence: v.optional(v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(99)), 68),
        fallback: v.optional(v.array(v.picklist(['any', 'area', 'singleWifi']))),
        desired: v.optional(v.array(v.literal('altitude'))),
        required: v.optional(v.array(v.literal('altitude'))),
        cdma: v.optional(
          v.pipe(
            v.pipe(v.array(CdmaSchema), v.minLength(1), v.maxLength(16)),
            v.description('CDMA cells (CDMA2000)'),
          ),
        ),
        client: v.optional(ClientInfoSchema),
        gsm: v.optional(
          v.pipe(
            v.pipe(v.array(GsmSchema), v.minLength(1), v.maxLength(16)),
            v.description('GSM cells (GERAN)'),
          ),
        ),
        lte: v.optional(
          v.pipe(
            v.pipe(v.array(LteSchema), v.minLength(1), v.maxLength(16)),
            v.description('LTE cells (E-UTRA, 4G)'),
          ),
        ),
        tdscdma: v.optional(
          v.pipe(
            v.pipe(v.array(TdscdmaSchema), v.minLength(1), v.maxLength(16)),
            v.description('TD-SCDMA cells (UTRA-TDD, 3G UMTS TDD)'),
          ),
        ),
        wcdma: v.optional(
          v.pipe(
            v.pipe(v.array(WcdmaSchema), v.minLength(1), v.maxLength(16)),
            v.description('WCDMA cells (UTRA-FDD, 3G UMTS)'),
          ),
        ),
        wlan: v.optional(
          v.pipe(
            v.pipe(v.array(WlanLocateSchema), v.minLength(1), v.maxLength(256)),
            v.description(
              'WLAN access positions. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell. Alternatively, you can allow fallbacks to less accurate single WLAN AP location estimates by using the setting `fallback=singleWifi`.\n',
            ),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({ location: PositionLocateSchema }),
        v.description('Object wrapper for the response to a location request.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
