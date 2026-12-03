import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      userId: v.pipe(v.string(), v.minCodePoints(1)),
      size: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(64n), v.literal(512n)]),
      ),
      guestFallback: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      v: v.optional(v.optional(v.string(), '')),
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
    v.object({
      userId: v.pipe(v.string(), v.minCodePoints(1)),
      size: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(64n), v.literal(512n)]),
      ),
      guestFallback: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      v: v.optional(v.optional(v.string(), '')),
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
  .output(v.object({ token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexPhpLoginV2Poll = os
  .route({
    method: 'POST',
    path: '/index.php/login/v2/poll',
    tags: ['client_flow_login_v2'],
    summary: 'Poll the login flow credentials',
    successDescription: 'Login flow credentials returned',
  })
  .input(v.object({ token: v.pipe(v.string(), v.description('Token of the flow')) }))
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
    v.object({
      guestName: v.string(),
      size: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(64n), v.literal(512n)]),
      ),
      darkTheme: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
          'false',
        ),
      ),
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
    v.object({
      guestName: v.string(),
      size: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.union([v.literal(64n), v.literal(512n)]),
      ),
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
    v.object({
      file: v.optional(v.optional(v.string(), '')),
      x: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(-1n),
          ),
          '32',
        ),
      ),
      y: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(-1n),
          ),
          '32',
        ),
      ),
      a: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      forceIcon: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      mode: v.optional(v.optional(v.picklist(['fill', 'cover']), 'fill')),
      mimeFallback: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    v.object({
      fileId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      x: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(-1n),
          ),
          '32',
        ),
      ),
      y: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(-1n),
          ),
          '32',
        ),
      ),
      a: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      forceIcon: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      mode: v.optional(v.optional(v.picklist(['fill', 'cover']), 'fill')),
      mimeFallback: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .input(v.object({ mime: v.optional(v.optional(v.string(), 'application/octet-stream')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexPhpCoreReferencesPreviewReferenceId = os
  .route({
    method: 'GET',
    path: '/index.php/core/references/preview/{referenceId}',
    tags: ['reference'],
    summary: 'Get a preview for a reference',
    successDescription: 'Preview returned',
  })
  .input(v.object({ referenceId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexPhpCoreWipeCheck = os
  .route({
    method: 'POST',
    path: '/index.php/core/wipe/check',
    tags: ['wipe'],
    summary: 'Check if the device should be wiped',
    successDescription: 'Device should be wiped',
  })
  .input(v.object({ token: v.pipe(v.string(), v.description('App password')) }))
  .output(v.object({ wipe: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexPhpCoreWipeSuccess = os
  .route({
    method: 'POST',
    path: '/index.php/core/wipe/success',
    tags: ['wipe'],
    summary: 'Finish the wipe',
    successDescription: 'Wipe finished successfully',
  })
  .input(v.object({ token: v.pipe(v.string(), v.description('App password')) }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
