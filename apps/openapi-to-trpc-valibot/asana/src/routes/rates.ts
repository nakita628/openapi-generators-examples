import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          parent: v.string(),
          resource: v.string(),
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          offset: v.string(),
          opt_fields: v.array(v.picklist(['offset', 'path', 'uri'])),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({ data: v.array(RateOrPlaceholderCompactSchema), next_page: NextPageSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRates: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(
            v.picklist([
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
          ),
          data: RateRequestSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ data: RateResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRatesRateGid: t.procedure
    .input(
      v.object({
        rate_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: RateResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRatesRateGid: t.procedure
    .input(
      v.object({
        rate_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
          ),
        ),
        data: v.optional(RateUpdateRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: RateResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRatesRateGid: t.procedure
    .input(v.object({ rate_gid: v.string(), opt_pretty: v.optional(v.boolean()) }))
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
