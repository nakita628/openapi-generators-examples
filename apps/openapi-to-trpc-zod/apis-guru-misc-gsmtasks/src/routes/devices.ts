import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BlankEnumSchema,
  DeviceSchema,
  PaginatedDeviceListSchema,
  TimezoneEnumSchema,
} from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  getDevices: t.procedure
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
        search: z.string().exactOptional(),
        user: z.string().exactOptional(),
        user__account_roles__account: z.string().exactOptional(),
      }),
    )
    .output(PaginatedDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevices: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        battery_level: z.int().min(0).max(2147483647).nullable().exactOptional(),
        brand: z.string().max(100).nullable().exactOptional(),
        build_number: z.string().max(100).nullable().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        device_country: z.string().max(2).nullable().exactOptional(),
        device_id: z.string().max(100).nullable().exactOptional(),
        device_locale: z.string().max(100).nullable().exactOptional(),
        free_disk_storage: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
          .nullable()
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        ios_app_tracking_permission: z.string().max(100).nullable().exactOptional(),
        is_charging: z.boolean().nullable().exactOptional(),
        location_permission: z.string().max(100).nullable().exactOptional(),
        manufacturer: z.string().max(100).nullable().exactOptional(),
        model: z.string().max(100).nullable().exactOptional(),
        motion_permission: z.string().max(100).nullable().exactOptional(),
        notification_permission: z.string().max(100).nullable().exactOptional(),
        readable_version: z.string().max(100).nullable().exactOptional(),
        system_name: z.string().max(100).nullable().exactOptional(),
        system_version: z.string().max(100).nullable().exactOptional(),
        timezone: z.xor([TimezoneEnumSchema, BlankEnumSchema]).exactOptional(),
        url: z.url().meta({ readOnly: true }),
        user: z.url(),
        version: z.string().max(100).nullable().exactOptional(),
      }),
    )
    .output(DeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(DeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
