import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OCSMetaSchema, WidgetItemSchema, WidgetItemsSchema, WidgetSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsDashboardApiV1WidgetItems: t.procedure
    .input(
      z.object({
        sinceIds: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(30n))
          .default(7n)
          .exactOptional(),
        'widgets[]': z.array(z.string()).default([]).exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.record(z.string(), z.array(WidgetItemSchema)),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsDashboardApiV2WidgetItems: t.procedure
    .input(
      z.object({
        sinceIds: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(30n))
          .default(7n)
          .exactOptional(),
        'widgets[]': z.array(z.string()).default([]).exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), WidgetItemsSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsDashboardApiV1Widgets: t.procedure
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), WidgetSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsDashboardApiV3Layout: t.procedure
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ layout: z.array(z.string()) }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsDashboardApiV3Layout: t.procedure
    .input(z.object({ layout: z.array(z.string()).meta({ description: 'The new layout' }) }))
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ layout: z.array(z.string()) }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsDashboardApiV3Statuses: t.procedure
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ statuses: z.array(z.string()) }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsDashboardApiV3Statuses: t.procedure
    .input(z.object({ statuses: z.array(z.string()).meta({ description: 'The new statuses' }) }))
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ statuses: z.array(z.string()) }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
