import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LoginFlowV2CredentialsSchema, LoginFlowV2Schema } from '../components'

const t = initTRPC.create()

export const indexPhpRouter = t.router({
  getIndexPhpAvatarUserIdSizeDark: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.minCodePoints(1)),
        size: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(64n), v.literal(512n)]),
        ),
        guestFallback: v.optional(v.boolean(), false),
        v: v.optional(v.string(), ''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAvatarUserIdSize: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.minCodePoints(1)),
        size: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(64n), v.literal(512n)]),
        ),
        guestFallback: v.optional(v.boolean(), false),
        v: v.optional(v.string(), ''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpCsrftoken: t.procedure.output(v.object({ token: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIndexPhpLoginV2Poll: t.procedure
    .input(v.object({ token: v.pipe(v.string(), v.description('Token of the flow')) }))
    .output(LoginFlowV2CredentialsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpLoginV2: t.procedure.output(LoginFlowV2Schema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexPhpAvatarGuestGuestNameSize: t.procedure
    .input(
      v.object({
        guestName: v.string(),
        size: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(64n), v.literal(512n)]),
        ),
        darkTheme: v.optional(v.nullable(v.boolean()), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAvatarGuestGuestNameSizeDark: t.procedure
    .input(
      v.object({
        guestName: v.string(),
        size: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(64n), v.literal(512n)]),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpLoginConfirm: t.procedure
    .input(v.object({ password: v.pipe(v.string(), v.description('The password of the user')) }))
    .output(
      v.object({
        lastLogin: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpOcmProvider: t.procedure
    .output(
      v.object({
        enabled: v.boolean(),
        apiVersion: v.string(),
        endPoint: v.string(),
        resourceTypes: v.array(
          v.object({
            name: v.string(),
            shareTypes: v.array(v.string()),
            protocols: v.object({ webdav: v.string() }),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpCorePreviewPng: t.procedure
    .input(
      v.object({
        file: v.optional(v.string(), ''),
        x: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(-1n),
          ),
          32n,
        ),
        y: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(-1n),
          ),
          32n,
        ),
        a: v.optional(v.boolean(), false),
        forceIcon: v.optional(v.boolean(), true),
        mode: v.optional(v.picklist(['fill', 'cover']), 'fill'),
        mimeFallback: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpCorePreview: t.procedure
    .input(
      v.object({
        fileId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        x: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(-1n),
          ),
          32n,
        ),
        y: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(-1n),
          ),
          32n,
        ),
        a: v.optional(v.boolean(), false),
        forceIcon: v.optional(v.boolean(), true),
        mode: v.optional(v.picklist(['fill', 'cover']), 'fill'),
        mimeFallback: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpCoreMimeicon: t.procedure
    .input(v.object({ mime: v.optional(v.string(), 'application/octet-stream') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpCoreReferencesPreviewReferenceId: t.procedure
    .input(v.object({ referenceId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpCoreWipeCheck: t.procedure
    .input(v.object({ token: v.pipe(v.string(), v.description('App password')) }))
    .output(v.object({ wipe: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpCoreWipeSuccess: t.procedure
    .input(v.object({ token: v.pipe(v.string(), v.description('App password')) }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
