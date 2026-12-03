import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LoginFlowV2CredentialsSchema, LoginFlowV2Schema } from '../components'

const t = initTRPC.create()

export const indexPhpRouter = t.router({
  getIndexPhpAvatarUserIdSizeDark: t.procedure
    .input(
      z.object({
        userId: z.string().min(1),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(64n), z.literal(512n)])),
        guestFallback: z.boolean().default(false).exactOptional(),
        v: z.string().default('').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAvatarUserIdSize: t.procedure
    .input(
      z.object({
        userId: z.string().min(1),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(64n), z.literal(512n)])),
        guestFallback: z.boolean().default(false).exactOptional(),
        v: z.string().default('').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpCsrftoken: t.procedure.output(z.object({ token: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIndexPhpLoginV2Poll: t.procedure
    .input(z.object({ token: z.string().meta({ description: 'Token of the flow' }) }))
    .output(LoginFlowV2CredentialsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpLoginV2: t.procedure.output(LoginFlowV2Schema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexPhpAvatarGuestGuestNameSize: t.procedure
    .input(
      z.object({
        guestName: z.string(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(64n), z.literal(512n)])),
        darkTheme: z.boolean().nullable().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAvatarGuestGuestNameSizeDark: t.procedure
    .input(
      z.object({
        guestName: z.string(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(64n), z.literal(512n)])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpLoginConfirm: t.procedure
    .input(z.object({ password: z.string().meta({ description: 'The password of the user' }) }))
    .output(
      z.object({
        lastLogin: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpOcmProvider: t.procedure
    .output(
      z.object({
        enabled: z.boolean(),
        apiVersion: z.string(),
        endPoint: z.string(),
        resourceTypes: z.array(
          z.object({
            name: z.string(),
            shareTypes: z.array(z.string()),
            protocols: z.object({ webdav: z.string() }),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpCorePreviewPng: t.procedure
    .input(
      z.object({
        file: z.string().default('').exactOptional(),
        x: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-1n))
          .default(32n)
          .exactOptional(),
        y: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-1n))
          .default(32n)
          .exactOptional(),
        a: z.boolean().default(false).exactOptional(),
        forceIcon: z.boolean().default(true).exactOptional(),
        mode: z.enum(['fill', 'cover']).default('fill').exactOptional(),
        mimeFallback: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpCorePreview: t.procedure
    .input(
      z.object({
        fileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        x: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-1n))
          .default(32n)
          .exactOptional(),
        y: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-1n))
          .default(32n)
          .exactOptional(),
        a: z.boolean().default(false).exactOptional(),
        forceIcon: z.boolean().default(true).exactOptional(),
        mode: z.enum(['fill', 'cover']).default('fill').exactOptional(),
        mimeFallback: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpCoreMimeicon: t.procedure
    .input(z.object({ mime: z.string().default('application/octet-stream').exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpCoreReferencesPreviewReferenceId: t.procedure
    .input(z.object({ referenceId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpCoreWipeCheck: t.procedure
    .input(z.object({ token: z.string().meta({ description: 'App password' }) }))
    .output(z.object({ wipe: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpCoreWipeSuccess: t.procedure
    .input(z.object({ token: z.string().meta({ description: 'App password' }) }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
