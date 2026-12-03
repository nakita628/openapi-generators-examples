import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { HolidaySchema, ProvinceSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1: t.procedure
    .output(
      v.partial(
        v.object({
          _links: v.partial(
            v.object({
              holidays: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.description('Domain to get all holidays'),
                    v.metadata({ examples: ['https://canada-holidays.ca/api/v1/holidays'] }),
                  ),
                }),
              ),
              provinces: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.description('Domain to get all provinces'),
                    v.metadata({ examples: ['https://canada-holidays.ca/api/v1/provinces'] }),
                  ),
                }),
              ),
              self: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.description('Root domain'),
                    v.metadata({ examples: ['https://canada-holidays.ca/api/v1/'] }),
                  ),
                }),
              ),
              spec: v.partial(
                v.object({
                  href: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['https://canada-holidays.ca/api/v1/spec'] }),
                  ),
                }),
              ),
            }),
          ),
          message: v.pipe(
            v.string(),
            v.description('A welcome message'),
            v.metadata({ examples: ['Hello / Bonjour!'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Holidays: t.procedure
    .input(
      v.object({
        year: v.optional(v.pipe(v.number(), v.integer(), v.minValue(2016), v.maxValue(2029)), 2023),
        federal: v.optional(v.picklist(['1', '0', 'true', 'false'])),
        optional: v.optional(v.picklist(['1', '0', 'true', 'false']), 'false'),
      }),
    )
    .output(v.partial(v.object({ holidays: v.array(HolidaySchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HolidaysHolidayId: t.procedure
    .input(
      v.object({
        holidayId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(32)),
          v.metadata({ examples: [2] }),
        ),
        year: v.optional(v.pipe(v.number(), v.integer(), v.minValue(2016), v.maxValue(2029)), 2023),
        optional: v.optional(v.picklist(['1', '0', 'true', 'false']), 'false'),
      }),
    )
    .output(v.partial(v.object({ holiday: HolidaySchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Provinces: t.procedure
    .input(
      v.object({
        year: v.optional(v.pipe(v.number(), v.integer(), v.minValue(2016), v.maxValue(2029)), 2023),
        optional: v.optional(v.picklist(['1', '0', 'true', 'false']), 'false'),
      }),
    )
    .output(v.partial(v.object({ provinces: v.array(ProvinceSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProvincesProvinceId: t.procedure
    .input(
      v.object({
        provinceId: v.pipe(
          v.picklist([
            'AB',
            'BC',
            'MB',
            'NB',
            'NL',
            'NS',
            'NT',
            'NU',
            'ON',
            'PE',
            'QC',
            'SK',
            'YT',
          ]),
          v.metadata({ examples: ['MB'] }),
        ),
        year: v.optional(v.pipe(v.number(), v.integer(), v.minValue(2016), v.maxValue(2029)), 2023),
        optional: v.optional(v.picklist(['1', '0', 'true', 'false']), 'false'),
      }),
    )
    .output(v.partial(v.object({ province: ProvinceSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Spec: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
