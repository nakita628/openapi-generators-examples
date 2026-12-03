import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  LocationSchema,
  PaginatedTimeLocationFeatureListSchema,
  TimeLocationFeatureSchema,
  TimeLocationStateEnumSchema,
} from '../components'

const t = initTRPC.create()

export const timeLocationFeaturesRouter = t.router({
  getTimeLocationFeatures: t.procedure
    .input(
      z.object({
        created_at__date: z.iso.date().exactOptional(),
        created_at__date_or_isnull: z.iso.date().exactOptional(),
        created_at__gt: z.string().exactOptional(),
        created_at__gt_or_isnull: z.string().exactOptional(),
        created_at__gte: z.string().exactOptional(),
        created_at__gte_or_isnull: z.string().exactOptional(),
        created_at__lt: z.string().exactOptional(),
        created_at__lt_or_isnull: z.string().exactOptional(),
        created_at__lte: z.string().exactOptional(),
        created_at__lte_or_isnull: z.string().exactOptional(),
        cursor: z.int().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        page_size: z.int().exactOptional(),
        state: z.enum(['unknown', 'stopped', 'moving']).exactOptional(),
        time__date: z.iso.date().exactOptional(),
        time__date_or_isnull: z.iso.date().exactOptional(),
        time__gt: z.string().exactOptional(),
        time__gt_or_isnull: z.string().exactOptional(),
        time__gte: z.string().exactOptional(),
        time__gte_or_isnull: z.string().exactOptional(),
        time__lt: z.string().exactOptional(),
        time__lt_or_isnull: z.string().exactOptional(),
        time__lte: z.string().exactOptional(),
        time__lte_or_isnull: z.string().exactOptional(),
        updated_at__date: z.iso.date().exactOptional(),
        updated_at__date_or_isnull: z.iso.date().exactOptional(),
        updated_at__gt: z.string().exactOptional(),
        updated_at__gt_or_isnull: z.string().exactOptional(),
        updated_at__gte: z.string().exactOptional(),
        updated_at__gte_or_isnull: z.string().exactOptional(),
        updated_at__lt: z.string().exactOptional(),
        updated_at__lt_or_isnull: z.string().exactOptional(),
        updated_at__lte: z.string().exactOptional(),
        updated_at__lte_or_isnull: z.string().exactOptional(),
        user: z.string().exactOptional(),
      }),
    )
    .output(PaginatedTimeLocationFeatureListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimeLocationFeatures: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        accuracy: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
        altitude: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
        battery_level: z
          .string()
          .regex(/^-?\d{0,1}(?:\.\d{0,3})?$/)
          .nullable()
          .exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        heading: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        location: LocationSchema,
        model: z.string().meta({ readOnly: true }),
        source: z.string().meta({ readOnly: true }),
        speed: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
        state: TimeLocationStateEnumSchema.exactOptional(),
        time: z.iso.datetime({ offset: true }),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        user: z.url().meta({ readOnly: true }),
      }),
    )
    .output(TimeLocationFeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimeLocationFeaturesId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(TimeLocationFeatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTimeLocationFeaturesId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        accuracy: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
        altitude: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
        battery_level: z
          .string()
          .regex(/^-?\d{0,1}(?:\.\d{0,3})?$/)
          .nullable()
          .exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        heading: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
        location: LocationSchema,
        model: z.string().meta({ readOnly: true }),
        source: z.string().meta({ readOnly: true }),
        speed: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
        state: TimeLocationStateEnumSchema.exactOptional(),
        time: z.iso.datetime({ offset: true }),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        user: z.url().meta({ readOnly: true }),
      }),
    )
    .output(TimeLocationFeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTimeLocationFeaturesId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTimeLocationFeaturesId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        accuracy: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
        altitude: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
        battery_level: z
          .string()
          .regex(/^-?\d{0,1}(?:\.\d{0,3})?$/)
          .nullable()
          .exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        heading: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
        location: LocationSchema.exactOptional(),
        model: z.string().meta({ readOnly: true }).exactOptional(),
        source: z.string().meta({ readOnly: true }).exactOptional(),
        speed: z.int().min(-2147483648).max(2147483647).nullable().exactOptional(),
        state: TimeLocationStateEnumSchema.exactOptional(),
        time: z.iso.datetime({ offset: true }).exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        user: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(TimeLocationFeatureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
