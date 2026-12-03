import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const reportRouter = t.router({
  getReportCountryAll: t.procedure
    .input(
      v.object({
        date: v.string(),
        'date-format': v.optional(
          v.picklist(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']),
          'YYYY-MM-DD',
        ),
        format: v.optional(v.picklist(['json', 'xml']), 'json'),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            country: v.string(),
            date: v.string(),
            latitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            longitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            province: v.array(
              v.partial(
                v.object({
                  active: v.pipe(v.number(), v.integer()),
                  confirmed: v.pipe(v.number(), v.integer()),
                  deaths: v.pipe(v.number(), v.integer()),
                  recovered: v.pipe(v.number(), v.integer()),
                }),
              ),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportCountryCode: t.procedure
    .input(
      v.object({
        code: v.string(),
        date: v.string(),
        'date-format': v.optional(
          v.picklist(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']),
          'YYYY-MM-DD',
        ),
        format: v.optional(v.picklist(['json', 'xml']), 'json'),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            country: v.string(),
            date: v.string(),
            latitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            longitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            province: v.array(
              v.partial(
                v.object({
                  active: v.pipe(v.number(), v.integer()),
                  confirmed: v.pipe(v.number(), v.integer()),
                  deaths: v.pipe(v.number(), v.integer()),
                  recovered: v.pipe(v.number(), v.integer()),
                }),
              ),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportCountryName: t.procedure
    .input(
      v.object({
        name: v.string(),
        date: v.string(),
        'date-format': v.optional(
          v.picklist(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']),
          'YYYY-MM-DD',
        ),
        format: v.optional(v.picklist(['json', 'xml']), 'json'),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            country: v.string(),
            date: v.string(),
            latitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            longitude: v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            province: v.array(
              v.partial(
                v.object({
                  active: v.pipe(v.number(), v.integer()),
                  confirmed: v.pipe(v.number(), v.integer()),
                  deaths: v.pipe(v.number(), v.integer()),
                  recovered: v.pipe(v.number(), v.integer()),
                }),
              ),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportTotals: t.procedure
    .input(
      v.object({
        date: v.optional(v.string()),
        'date-format': v.optional(
          v.picklist(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY']),
          'YYYY-MM-DD',
        ),
        format: v.optional(v.picklist(['json', 'xml']), 'json'),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            active: v.pipe(v.number(), v.integer()),
            confirmed: v.pipe(v.number(), v.integer()),
            critical: v.pipe(v.number(), v.integer()),
            date: v.string(),
            deaths: v.pipe(v.number(), v.integer()),
            recovered: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
