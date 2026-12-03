import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      userId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      size: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('64n | 512n'),
      'guestFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'v?': type('string'),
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
    type({
      userId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      size: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('64n | 512n'),
      'guestFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'v?': type('string'),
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
  .output(type({ token: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexPhpLoginV2Poll = os
  .route({
    method: 'POST',
    path: '/index.php/login/v2/poll',
    tags: ['client_flow_login_v2'],
    summary: 'Poll the login flow credentials',
    successDescription: 'Login flow credentials returned',
  })
  .input(type({ token: type('string').describe('Token of the flow') }))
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
    type({
      guestName: type('string'),
      size: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('64n | 512n'),
      'darkTheme?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).or('null'),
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
    type({
      guestName: type('string'),
      size: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('64n | 512n'),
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
  .input(type({ password: type('string').describe('The password of the user') }))
  .output(
    type({
      lastLogin: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
    type({
      enabled: 'boolean',
      apiVersion: 'string',
      endPoint: 'string',
      resourceTypes: type(
        type({ name: 'string', shareTypes: 'string[]', protocols: type({ webdav: 'string' }) }),
      ).array(),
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
    type({
      'file?': type('string'),
      'x?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
      'y?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
      'a?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'forceIcon?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'mode?': type("'fill' | 'cover'"),
      'mimeFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      fileId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'x?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
      'y?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
      'a?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'forceIcon?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'mode?': type("'fill' | 'cover'"),
      'mimeFallback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ 'mime?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexPhpCoreReferencesPreviewReferenceId = os
  .route({
    method: 'GET',
    path: '/index.php/core/references/preview/{referenceId}',
    tags: ['reference'],
    summary: 'Get a preview for a reference',
    successDescription: 'Preview returned',
  })
  .input(type({ referenceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexPhpCoreWipeCheck = os
  .route({
    method: 'POST',
    path: '/index.php/core/wipe/check',
    tags: ['wipe'],
    summary: 'Check if the device should be wiped',
    successDescription: 'Device should be wiped',
  })
  .input(type({ token: type('string').describe('App password') }))
  .output(type({ wipe: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexPhpCoreWipeSuccess = os
  .route({
    method: 'POST',
    path: '/index.php/core/wipe/success',
    tags: ['wipe'],
    summary: 'Finish the wipe',
    successDescription: 'Wipe finished successfully',
  })
  .input(type({ token: type('string').describe('App password') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
