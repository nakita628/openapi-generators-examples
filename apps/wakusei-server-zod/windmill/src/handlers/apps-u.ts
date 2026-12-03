import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ custom_path: z.string() }))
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
  .input(z.object({ custom_path: z.string() }))
  .output(
    z.intersection(
      AppWithLastVersionSchema,
      z.object({ workspace_id: z.string().exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsUEmbedTokenByCustomPathCustomPath = os
  .route({
    method: 'GET',
    path: '/apps_u/embed_token_by_custom_path/{custom_path}',
    tags: ['app'],
    summary: 'get app embed token by custom path',
    successDescription: 'embed token',
  })
  .input(z.object({ custom_path: z.string(), sdk_consent: z.stringbool().exactOptional() }))
  .output(EmbedTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
