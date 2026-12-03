import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OCSMetaSchema, PredefinedSchema, PrivateSchema, PublicSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  putOcsV2PhpAppsUserStatusApiV1Heartbeat: t.procedure
    .input(z.object({ status: z.string().meta({ description: 'Only online, away' }) }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PrivateSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsUserStatusApiV1PredefinedStatuses: t.procedure
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(PredefinedSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsUserStatusApiV1Statuses: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .nullable()
          .default(null)
          .exactOptional(),
        lastId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .nullable()
          .default(null)
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(PublicSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsUserStatusApiV1StatusesUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PublicSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsUserStatusApiV1UserStatus: t.procedure
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PrivateSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsUserStatusApiV1UserStatusStatus: t.procedure
    .input(z.object({ statusType: z.string().meta({ description: 'The new status type' }) }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PrivateSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsUserStatusApiV1UserStatusMessagePredefined: t.procedure
    .input(
      z.object({
        messageId: z.string().meta({ description: 'ID of the predefined message' }),
        clearAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'When the message should be cleared' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PrivateSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsUserStatusApiV1UserStatusMessageCustom: t.procedure
    .input(
      z.object({
        statusIcon: z
          .string()
          .nullable()
          .meta({ description: 'Icon of the status' })
          .exactOptional(),
        message: z
          .string()
          .nullable()
          .meta({ description: 'Message of the status' })
          .exactOptional(),
        clearAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'When the message should be cleared' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PrivateSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsUserStatusApiV1UserStatusMessage: t.procedure
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsUserStatusApiV1UserStatusRevertMessageId: t.procedure
    .input(z.object({ messageId: z.string() }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.union([PrivateSchema, z.array(z.any()).max(0)]),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
