import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OCSMetaSchema,
  RecipientSchema,
  ShareSchema,
  StateSchema,
  UserStatusSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsSharingApiV1Recipients: t.procedure
    .input(
      z.object({
        'filterRecipientTypeClasses[]': z.array(z.string().min(1)).nullable().exactOptional(),
        query: z.string(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(100n))
          .default(10n)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .exactOptional(),
        id: z.string().nullable().default(null).exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RecipientSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSharingApiV1Secret: t.procedure
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSharingApiV1Share: t.procedure
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSharingApiV1ShareIdState: t.procedure
    .input(
      z.object({
        id: z.string(),
        state: StateSchema.meta({ description: 'New state of the share' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSharingApiV1ShareIdUserStatus: t.procedure
    .input(
      z.object({
        id: z.string(),
        userStatus: UserStatusSchema.meta({ description: 'New user status for the share' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSharingApiV1ShareIdSource: t.procedure
    .input(
      z.object({
        id: z.string(),
        class: z.string().min(1).meta({ description: 'Type class of the source' }),
        value: z.string().min(1).meta({ description: 'Value of the source' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSharingApiV1ShareIdSource: t.procedure
    .input(z.object({ id: z.string(), class: z.string().min(1), value: z.string().min(1) }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSharingApiV1ShareIdRecipient: t.procedure
    .input(
      z.object({
        id: z.string(),
        class: z.string().min(1).meta({ description: 'Type class of the recipient' }),
        value: z.string().min(1).meta({ description: 'Value of the recipient' }),
        instance: z
          .string()
          .min(1)
          .nullable()
          .meta({ description: 'Instance of the recipient' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSharingApiV1ShareIdRecipient: t.procedure
    .input(
      z.object({
        id: z.string(),
        class: z.string().min(1),
        value: z.string().min(1),
        instance: z.string().min(1).nullable().exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSharingApiV1ShareIdRecipientSecret: t.procedure
    .input(
      z.object({
        id: z.string(),
        class: z.string().min(1).meta({ description: 'Type class of the recipient' }),
        value: z.string().min(1).meta({ description: 'Value of the recipient' }),
        instance: z
          .string()
          .min(1)
          .nullable()
          .meta({ description: 'Instance of the recipient' })
          .exactOptional(),
        secret: z.string().min(1).meta({ description: 'Secret of the recipient' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSharingApiV1ShareIdProperty: t.procedure
    .input(
      z.object({
        id: z.string(),
        class: z.string().min(1).meta({ description: 'Type class of the property' }),
        value: z.string().nullable().meta({ description: 'Value of the property' }).exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSharingApiV1ShareIdPermission: t.procedure
    .input(
      z.object({
        id: z.string(),
        class: z.string().min(1).meta({ description: 'Type class of the permission' }),
        enabled: z.boolean().meta({ description: 'Enabled state of the permission' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSharingApiV1ShareIdRecipientPermission: t.procedure
    .input(
      z.object({
        id: z.string(),
        recipientClass: z.string().min(1).meta({ description: 'Type class of the recipient' }),
        recipientValue: z.string().min(1).meta({ description: 'Value of the recipient' }),
        recipientInstance: z
          .string()
          .min(1)
          .nullable()
          .meta({ description: 'Instance of the recipient' })
          .exactOptional(),
        permissionClass: z.string().min(1).meta({ description: 'Type class of the permission' }),
        enabled: z.boolean().meta({ description: 'Enabled state of the permission' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSharingApiV1ShareIdPermissionPreset: t.procedure
    .input(
      z.object({
        id: z.string(),
        permissionPresetClass: z
          .string()
          .min(1)
          .meta({ description: 'New permission preset of the share' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSharingApiV1ShareId: t.procedure
    .input(
      z.object({
        id: z.string(),
        secret: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Secret of the share' })
          .exactOptional(),
        arguments: z
          .record(z.string(), z.object({}))
          .default({})
          .meta({ description: 'Arguments for accessing the share' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSharingApiV1ShareId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSharingApiV1Shares: t.procedure
    .input(
      z.object({
        filterSourceTypeClass: z.string().min(1).nullable().exactOptional(),
        filterSourceTypeValue: z.string().min(1).nullable().exactOptional(),
        filterState: StateSchema.nullable().exactOptional(),
        filterUserStatus: UserStatusSchema.nullable().exactOptional(),
        lastShareID: z.string().nullable().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(100n))
          .default(100n)
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ShareSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
