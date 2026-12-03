import { os } from '@orpc/server'
import * as z from 'zod'
import { LoginFlowV2CredentialsSchema, LoginFlowV2Schema } from '../components'

export const getIndexPhpAvatarUserIdSizeDark = os
  .route({
    method: 'GET',
    path: '/index.php/avatar/{userId}/{size}/dark',
    tags: ['avatar'],
    summary: 'Get the dark avatar',
    successDescription: 'Avatar returned',
  })
  .input(
    z.object({
      userId: z.string().min(1),
      size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
      guestFallback: z.stringbool().default(false).exactOptional(),
      v: z.string().default('').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexPhpAvatarUserIdSize = os
  .route({
    method: 'GET',
    path: '/index.php/avatar/{userId}/{size}',
    tags: ['avatar'],
    summary: 'Get the avatar',
    successDescription: 'Avatar returned',
  })
  .input(
    z.object({
      userId: z.string().min(1),
      size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
      guestFallback: z.stringbool().default(false).exactOptional(),
      v: z.string().default('').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexPhpCsrftoken = os
  .route({
    method: 'GET',
    path: '/index.php/csrftoken',
    tags: ['csrf_token'],
    summary: 'Returns a new CSRF token.',
    successDescription: 'CSRF token returned',
  })
  .output(z.object({ token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexPhpLoginV2Poll = os
  .route({
    method: 'POST',
    path: '/index.php/login/v2/poll',
    tags: ['client_flow_login_v2'],
    summary: 'Poll the login flow credentials',
    successDescription: 'Login flow credentials returned',
  })
  .input(z.object({ token: z.string().meta({ description: 'Token of the flow' }) }))
  .output(LoginFlowV2CredentialsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexPhpLoginV2 = os
  .route({
    method: 'POST',
    path: '/index.php/login/v2',
    tags: ['client_flow_login_v2'],
    summary: 'Init a login flow',
    successDescription: 'Login flow init returned',
  })
  .output(LoginFlowV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexPhpAvatarGuestGuestNameSize = os
  .route({
    method: 'GET',
    path: '/index.php/avatar/guest/{guestName}/{size}',
    tags: ['guest_avatar'],
    summary: 'Returns a guest avatar image response',
    successDescription: 'Custom avatar returned',
  })
  .input(
    z.object({
      guestName: z.string(),
      size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
      darkTheme: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().default(false),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexPhpAvatarGuestGuestNameSizeDark = os
  .route({
    method: 'GET',
    path: '/index.php/avatar/guest/{guestName}/{size}/dark',
    tags: ['guest_avatar'],
    summary: 'Returns a dark guest avatar image response',
    successDescription: 'Custom avatar returned',
  })
  .input(
    z.object({
      guestName: z.string(),
      size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexPhpLoginConfirm = os
  .route({
    method: 'POST',
    path: '/index.php/login/confirm',
    tags: ['login'],
    summary: 'Confirm the user password',
    successDescription: 'Password confirmation succeeded',
  })
  .input(z.object({ password: z.string().meta({ description: 'The password of the user' }) }))
  .output(
    z.object({
      lastLogin: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexPhpOcmProvider = os
  .route({
    method: 'GET',
    path: '/index.php/ocm-provider',
    tags: ['ocm'],
    summary:
      'generate a OCMProvider with local data and send it as DataResponse. This replaces the old PHP file ocm-provider/index.php',
    successDescription: 'OCM Provider details returned',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexPhpCorePreviewPng = os
  .route({
    method: 'GET',
    path: '/index.php/core/preview.png',
    tags: ['preview'],
    summary: 'Get a preview by file path',
    successDescription: 'Preview returned',
  })
  .input(
    z.object({
      file: z.string().default('').exactOptional(),
      x: z.coerce.bigint().pipe(z.int64().min(-1n)).default(32n).exactOptional(),
      y: z.coerce.bigint().pipe(z.int64().min(-1n)).default(32n).exactOptional(),
      a: z.stringbool().default(false).exactOptional(),
      forceIcon: z.stringbool().default(true).exactOptional(),
      mode: z.enum(['fill', 'cover']).default('fill').exactOptional(),
      mimeFallback: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexPhpCorePreview = os
  .route({
    method: 'GET',
    path: '/index.php/core/preview',
    tags: ['preview'],
    summary: 'Get a preview by file ID',
    successDescription: 'Preview returned',
  })
  .input(
    z.object({
      fileId: z.coerce.bigint().pipe(z.int64().min(1n)),
      x: z.coerce.bigint().pipe(z.int64().min(-1n)).default(32n).exactOptional(),
      y: z.coerce.bigint().pipe(z.int64().min(-1n)).default(32n).exactOptional(),
      a: z.stringbool().default(false).exactOptional(),
      forceIcon: z.stringbool().default(true).exactOptional(),
      mode: z.enum(['fill', 'cover']).default('fill').exactOptional(),
      mimeFallback: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexPhpCoreMimeicon = os
  .route({
    method: 'GET',
    path: '/index.php/core/mimeicon',
    tags: ['preview'],
    summary: 'Get a preview by mime',
  })
  .input(z.object({ mime: z.string().default('application/octet-stream').exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexPhpCoreReferencesPreviewReferenceId = os
  .route({
    method: 'GET',
    path: '/index.php/core/references/preview/{referenceId}',
    tags: ['reference'],
    summary: 'Get a preview for a reference',
    successDescription: 'Preview returned',
  })
  .input(z.object({ referenceId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexPhpCoreWipeCheck = os
  .route({
    method: 'POST',
    path: '/index.php/core/wipe/check',
    tags: ['wipe'],
    summary: 'Check if the device should be wiped',
    successDescription: 'Device should be wiped',
  })
  .input(z.object({ token: z.string().meta({ description: 'App password' }) }))
  .output(z.object({ wipe: z.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexPhpCoreWipeSuccess = os
  .route({
    method: 'POST',
    path: '/index.php/core/wipe/success',
    tags: ['wipe'],
    summary: 'Finish the wipe',
    successDescription: 'Wipe finished successfully',
  })
  .input(z.object({ token: z.string().meta({ description: 'App password' }) }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
