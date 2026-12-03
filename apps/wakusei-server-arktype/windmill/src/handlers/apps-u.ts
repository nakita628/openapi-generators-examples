import { os } from '@orpc/server'
import { type } from 'arktype'
import { AppWithLastVersionSchema, EmbedTokenResponseSchema, GuestEntrySchema } from '../components'

export const getAppsUGuestEntryByCustomPathCustomPath = os
  .route({
    method: 'GET',
    path: '/apps_u/guest_entry_by_custom_path/{custom_path}',
    tags: ['app'],
    summary: 'whether the app behind a custom path admits guests',
    description:
      "The custom-path counterpart of `getGuestEntry`. Unauthenticated; 404 unless the app's execution mode is `guest`, and never on a deployment where guests are unavailable (the shared cloud). Returns the workspace too, since a custom URL may not carry it.",
    successDescription: 'the app is open to guests',
  })
  .input(type({ custom_path: type('string') }))
  .output(GuestEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsUPublicAppByCustomPathCustomPath = os
  .route({
    method: 'GET',
    path: '/apps_u/public_app_by_custom_path/{custom_path}',
    tags: ['app'],
    summary: 'get public app by custom path',
    successDescription: 'app details',
  })
  .input(type({ custom_path: type('string') }))
  .output(type(AppWithLastVersionSchema).and(type({ 'workspace_id?': 'string' })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsUEmbedTokenByCustomPathCustomPath = os
  .route({
    method: 'GET',
    path: '/apps_u/embed_token_by_custom_path/{custom_path}',
    tags: ['app'],
    summary: 'get app embed token by custom path',
    successDescription: 'embed token',
  })
  .input(
    type({
      custom_path: type('string'),
      'sdk_consent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(EmbedTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
