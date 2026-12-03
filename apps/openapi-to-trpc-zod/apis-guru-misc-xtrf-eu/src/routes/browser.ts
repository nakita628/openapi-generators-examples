import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ColumnDTOSchema,
  FilterPropertyDTOSchema,
  LocalSettingsDTOSchema,
  OrderDTOSchema,
  PermissionsDTOSchema,
  SettingsDTOSchema,
} from '../components'

const t = initTRPC.create()

export const browserRouter = t.router({
  getBrowser: t.procedure
    .input(
      z.object({
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        page: z.int32().default(0).exactOptional(),
        additionalOrder: z.string().exactOptional(),
        useDeferredColumns: z.string().exactOptional(),
        maxRows: z.int32().default(0).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrowserCsv: t.procedure
    .input(
      z.object({
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        separator: z.string().exactOptional(),
        secondarySeparator: z.string().exactOptional(),
        additionalOrder: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrowserViewsDetailsForClassName: t.procedure
    .input(
      z.object({ className: z.string(), placeName: z.string().default('default').exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrowserViewsDetailsForClassNameViewId: t.procedure
    .input(
      z.object({
        className: z.string(),
        placeName: z.string().default('default').exactOptional(),
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBrowserViewsDetailsForClassNameViewId: t.procedure
    .input(
      z.object({
        className: z.string(),
        'place name (denotes specific place in system with the table)': z
          .string()
          .default('default')
          .exactOptional(),
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrowserViewsForClassName: t.procedure
    .input(
      z.object({ className: z.string(), placeName: z.string().default('default').exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBrowserViewsForClassName: t.procedure
    .input(
      z.object({
        className: z.string(),
        columns: z.array(ColumnDTOSchema).exactOptional(),
        order: OrderDTOSchema.exactOptional(),
        permissions: PermissionsDTOSchema.exactOptional(),
        settings: SettingsDTOSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrowserViewsViewId: t.procedure
    .input(
      z.object({
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBrowserViewsViewId: t.procedure
    .input(
      z.object({
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        columns: z.array(ColumnDTOSchema).exactOptional(),
        order: OrderDTOSchema.exactOptional(),
        permissions: PermissionsDTOSchema.exactOptional(),
        settings: SettingsDTOSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBrowserViewsViewId: t.procedure
    .input(
      z.object({
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrowserViewsViewIdColumns: t.procedure
    .input(
      z.object({
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBrowserViewsViewIdColumns: t.procedure
    .input(
      z.object({
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: z.array(ColumnDTOSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBrowserViewsViewIdColumnsColumnName: t.procedure
    .input(
      z.object({
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        columnName: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrowserViewsViewIdColumnsColumnNameSettings: t.procedure
    .input(
      z.object({
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        columnName: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBrowserViewsViewIdColumnsColumnNameSettings: t.procedure
    .input(
      z.object({
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        columnName: z.string(),
        body: z.object({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrowserViewsViewIdFilter: t.procedure
    .input(
      z.object({
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBrowserViewsViewIdFilter: t.procedure
    .input(
      z.object({
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: z.array(FilterPropertyDTOSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBrowserViewsViewIdFilterFilterProperty: t.procedure
    .input(
      z.object({
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        filterProperty: z.string(),
        name: z.string().exactOptional(),
        settings: z.object({}).exactOptional(),
        settingsPresent: z.boolean().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrowserViewsViewIdOrder: t.procedure
    .input(
      z.object({
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBrowserViewsViewIdOrder: t.procedure
    .input(
      z.object({
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        column: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrowserViewsViewIdPermissions: t.procedure
    .input(
      z.object({
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBrowserViewsViewIdPermissions: t.procedure
    .input(
      z.object({
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        sharedGroups: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrowserViewsViewIdSettings: t.procedure
    .input(
      z.object({
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBrowserViewsViewIdSettings: t.procedure
    .input(
      z.object({
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        local: LocalSettingsDTOSchema.exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrowserViewsViewIdSettingsLocal: t.procedure
    .input(
      z.object({
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBrowserViewsViewIdSettingsLocal: t.procedure
    .input(
      z.object({
        viewId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        maxLinesInRow: z.int32().exactOptional(),
        maxRows: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
