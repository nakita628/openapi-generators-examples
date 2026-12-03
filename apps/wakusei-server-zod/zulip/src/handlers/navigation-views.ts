import { os } from '@orpc/server'
import * as z from 'zod'
import { JsonSuccessBaseSchema, JsonSuccessSchema, NavigationViewSchema } from '../components'

export const getNavigationViews = os
  .route({
    method: 'GET',
    path: '/navigation_views',
    tags: ['navigation_views'],
    summary: 'Get all navigation views',
    description:
      'Fetch all configured custom navigation views for the current user.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
    successDescription: 'Success.',
  })
  .output(
    z.intersection(
      JsonSuccessBaseSchema,
      z
        .strictObject({
          result: z.any().exactOptional(),
          msg: z.any().exactOptional(),
          navigation_views: z
            .array(NavigationViewSchema)
            .meta({
              description: "An array of dictionaries containing the user's navigation views.\n",
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              result: 'success',
              msg: '',
              navigation_views: [
                { fragment: 'narrow/is/alerted', is_pinned: false, name: 'Alert Words' },
              ],
            },
          ],
        }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNavigationViews = os
  .route({
    method: 'POST',
    path: '/navigation_views',
    tags: ['navigation_views'],
    summary: 'Add a navigation view',
    description:
      'Adds a new custom left sidebar navigation view configuration\nfor the current user.\n\nThis can be used both to configure built-in navigation views,\nor to add new navigation views.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
    successDescription: 'Request succeeded.',
  })
  .output(
    z.intersection(
      JsonSuccessBaseSchema,
      z
        .strictObject({ result: z.any().exactOptional(), msg: z.any().exactOptional() })
        .meta({ examples: [{ result: 'success', msg: '' }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNavigationViewsFragment = os
  .route({
    method: 'DELETE',
    path: '/navigation_views/{fragment}',
    tags: ['navigation_views'],
    summary: 'Remove a navigation view',
    description:
      'Remove a navigation view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n',
    successDescription: 'Success.',
  })
  .input(z.object({ fragment: z.string() }))
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNavigationViewsFragment = os
  .route({
    method: 'PATCH',
    path: '/navigation_views/{fragment}',
    tags: ['navigation_views'],
    summary: 'Update the navigation view',
    description:
      "Update the details of an existing configured navigation view,\nsuch as its name or whether it's pinned.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n",
    successDescription: 'Success.',
  })
  .input(z.object({ fragment: z.string() }))
  .output(
    z.intersection(
      JsonSuccessBaseSchema,
      z
        .strictObject({ result: z.any().exactOptional(), msg: z.any().exactOptional() })
        .meta({ examples: [{ result: 'success', msg: '' }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
