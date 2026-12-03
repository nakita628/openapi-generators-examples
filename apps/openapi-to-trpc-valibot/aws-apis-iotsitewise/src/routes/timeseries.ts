import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeTimeSeriesResponseSchema, ListTimeSeriesResponseSchema } from '../components'

const t = initTRPC.create()

export const timeseriesRouter = t.router({
  postTimeseriesAssociateAliasAssetIdPropertyId: t.procedure
    .input(
      v.object({
        alias: v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1)),
        assetId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        propertyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimeseriesDelete: t.procedure
    .input(
      v.partial(
        v.object({
          alias: v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1)),
          assetId: v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
          propertyId: v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimeseriesDescribe: t.procedure
    .input(
      v.partial(
        v.object({
          alias: v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1)),
          assetId: v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
          propertyId: v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
        }),
      ),
    )
    .output(DescribeTimeSeriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimeseriesDisassociateAliasAssetIdPropertyId: t.procedure
    .input(
      v.object({
        alias: v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1)),
        assetId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        propertyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimeseries: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          assetId: v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
          aliasPrefix: v.pipe(v.string(), v.regex(/[^\u0000-\u001F\u007F]+/), v.minCodePoints(1)),
          timeSeriesType: v.picklist(['ASSOCIATED', 'DISASSOCIATED']),
        }),
      ),
    )
    .output(ListTimeSeriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
