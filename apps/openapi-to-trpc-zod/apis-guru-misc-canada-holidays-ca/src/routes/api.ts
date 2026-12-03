import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HolidaySchema, ProvinceSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1: t.procedure
    .output(
      z.object({
        _links: z
          .object({
            holidays: z
              .object({
                href: z
                  .string()
                  .meta({
                    description: 'Domain to get all holidays',
                    examples: ['https://canada-holidays.ca/api/v1/holidays'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            provinces: z
              .object({
                href: z
                  .string()
                  .meta({
                    description: 'Domain to get all provinces',
                    examples: ['https://canada-holidays.ca/api/v1/provinces'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            self: z
              .object({
                href: z
                  .string()
                  .meta({
                    description: 'Root domain',
                    examples: ['https://canada-holidays.ca/api/v1/'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            spec: z
              .object({
                href: z
                  .string()
                  .meta({ examples: ['https://canada-holidays.ca/api/v1/spec'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: 'A welcome message', examples: ['Hello / Bonjour!'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Holidays: t.procedure
    .input(
      z.object({
        year: z.int().min(2016).max(2029).default(2023).exactOptional(),
        federal: z.enum(['1', '0', 'true', 'false']).exactOptional(),
        optional: z.enum(['1', '0', 'true', 'false']).default('false').exactOptional(),
      }),
    )
    .output(z.object({ holidays: z.array(HolidaySchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HolidaysHolidayId: t.procedure
    .input(
      z.object({
        holidayId: z
          .int()
          .min(1)
          .max(32)
          .meta({ examples: [2] }),
        year: z.int().min(2016).max(2029).default(2023).exactOptional(),
        optional: z.enum(['1', '0', 'true', 'false']).default('false').exactOptional(),
      }),
    )
    .output(z.object({ holiday: HolidaySchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Provinces: t.procedure
    .input(
      z.object({
        year: z.int().min(2016).max(2029).default(2023).exactOptional(),
        optional: z.enum(['1', '0', 'true', 'false']).default('false').exactOptional(),
      }),
    )
    .output(z.object({ provinces: z.array(ProvinceSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ProvincesProvinceId: t.procedure
    .input(
      z.object({
        provinceId: z
          .enum(['AB', 'BC', 'MB', 'NB', 'NL', 'NS', 'NT', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT'])
          .meta({ examples: ['MB'] }),
        year: z.int().min(2016).max(2029).default(2023).exactOptional(),
        optional: z.enum(['1', '0', 'true', 'false']).default('false').exactOptional(),
      }),
    )
    .output(z.object({ province: ProvinceSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Spec: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
