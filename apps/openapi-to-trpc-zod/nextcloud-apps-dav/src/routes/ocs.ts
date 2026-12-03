import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CurrentOutOfOfficeDataSchema,
  OCSMetaSchema,
  OutOfOfficeDataSchema,
  PendingFederatedCalendarSchema,
  UpcomingEventSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  postOcsV2PhpAppsDavApiV1Direct: t.procedure
    .input(
      z.object({
        fileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the file' }),
        expirationTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Duration until the link expires' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({ url: z.string() }) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsDavApiV1FederatedCalendarsPending: t.procedure
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.array(PendingFederatedCalendarSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsDavApiV1FederatedCalendarsPendingId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsDavApiV1FederatedCalendarsPendingId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsDavApiV1EventsUpcoming: t.procedure
    .input(z.object({ location: z.string().nullable().default(null).exactOptional() }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ events: z.array(UpcomingEventSchema) }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdNow: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CurrentOutOfOfficeDataSchema }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsDavApiV1OutOfOfficeUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsDavApiV1OutOfOfficeUserId: t.procedure
    .input(
      z.object({
        userId: z.string(),
        firstDay: z
          .string()
          .meta({ description: 'First day of the absence in format `YYYY-MM-DD`' }),
        lastDay: z.string().meta({ description: 'Last day of the absence in format `YYYY-MM-DD`' }),
        status: z
          .string()
          .meta({ description: 'Short text that is set as user status during the absence' }),
        message: z
          .string()
          .meta({
            description: 'Longer multiline message that is shown to others during the absence',
          }),
        replacementUserId: z
          .string()
          .nullable()
          .meta({ description: 'User id of the replacement user' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsDavApiV1OutOfOfficeUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCalendarExport: t.procedure
    .input(
      z.object({
        target: z.string().meta({ description: 'calendar id' }),
        type: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'data format' })
          .exactOptional(),
        options: z
          .object({
            rangeStart: z.string(),
            rangeCount: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n)),
          })
          .meta({ description: 'configuration options' })
          .exactOptional(),
        user: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'system user id' })
          .exactOptional(),
      }),
    )
    .output(z.file())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCalendarImport: t.procedure
    .input(
      z.object({
        transaction: z.string().meta({ description: 'client generated transaction id' }),
        target: z.string().meta({ description: 'calendar id' }),
        options: z
          .object({
            format: z.string().exactOptional(),
            validation: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
              .exactOptional(),
            errors: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.union([z.literal(0n), z.literal(1n)]))
              .exactOptional(),
            supersede: z.boolean().exactOptional(),
            showCreated: z.boolean().exactOptional(),
            showUpdated: z.boolean().exactOptional(),
            showSkipped: z.boolean().exactOptional(),
            showErrors: z.boolean().exactOptional(),
          })
          .meta({ description: 'configuration options' }),
        data: z.string().meta({ description: 'calendar data' }),
        user: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'system user id' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpContactsImport: t.procedure
    .input(
      z.object({
        transaction: z.string().meta({ description: 'client generated transaction id' }),
        target: z.string().meta({ description: 'address book id' }),
        options: z
          .object({
            format: z.string().exactOptional(),
            validation: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
              .exactOptional(),
            errors: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.union([z.literal(0n), z.literal(1n)]))
              .exactOptional(),
            supersede: z.boolean().exactOptional(),
          })
          .meta({ description: 'configuration options' }),
        data: z.string().meta({ description: 'contacts data' }),
        user: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'system user id' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
