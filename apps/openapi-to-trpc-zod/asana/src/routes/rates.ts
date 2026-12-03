import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EmptyResponseSchema,
  NextPageSchema,
  RateOrPlaceholderCompactSchema,
  RateRequestSchema,
  RateResponseSchema,
  RateUpdateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const ratesRouter = t.router({
  getRates: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        parent: z.string().exactOptional(),
        resource: z.string().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z.array(z.enum(['offset', 'path', 'uri'])).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(RateOrPlaceholderCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRates: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'created_by',
              'created_by.name',
              'currency_code',
              'parent',
              'parent.name',
              'parent.resource_subtype',
              'rate',
              'resource',
              'resource.name',
            ]),
          )
          .exactOptional(),
        data: RateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: RateResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRatesRateGid: t.procedure
    .input(
      z.object({
        rate_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'created_by',
              'created_by.name',
              'currency_code',
              'parent',
              'parent.name',
              'parent.resource_subtype',
              'rate',
              'resource',
              'resource.name',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: RateResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRatesRateGid: t.procedure
    .input(
      z.object({
        rate_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'created_by',
              'created_by.name',
              'currency_code',
              'parent',
              'parent.name',
              'parent.resource_subtype',
              'rate',
              'resource',
              'resource.name',
            ]),
          )
          .exactOptional(),
        data: RateUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: RateResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRatesRateGid: t.procedure
    .input(z.object({ rate_gid: z.string(), opt_pretty: z.boolean().exactOptional() }))
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
