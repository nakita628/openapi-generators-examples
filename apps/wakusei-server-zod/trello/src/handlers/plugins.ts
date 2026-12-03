import { os } from '@orpc/server'
import * as z from 'zod'
import { PluginListingSchema, PluginSchema, TrelloIDSchema } from '../components'

export const getPluginsId = os
  .route({
    method: 'GET',
    path: '/plugins/{id}/',
    summary: 'Get a Plugin',
    description: 'Get plugins',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .output(PluginSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsId = os
  .route({
    method: 'PUT',
    path: '/plugins/{id}/',
    summary: 'Update a Plugin',
    description: 'Update a Plugin',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .output(PluginSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsIdPluginListings = os
  .route({
    method: 'POST',
    path: '/plugins/{idPlugin}/listings',
    summary: 'Create a Listing for Plugin',
    description: 'Create a new listing for a given locale for your Power-Up',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idPlugin: TrelloIDSchema,
      description: z
        .string()
        .meta({ description: 'The description to show for the given locale' })
        .exactOptional(),
      locale: z
        .string()
        .meta({ description: 'The locale that this listing should be displayed for.' })
        .exactOptional(),
      overview: z
        .string()
        .meta({ description: 'The overview to show for the given locale.' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name to use for the given locale.' })
        .exactOptional(),
    }),
  )
  .output(PluginListingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsIdComplianceMemberPrivacy = os
  .route({
    method: 'GET',
    path: '/plugins/{id}/compliance/memberPrivacy',
    summary: "Get Plugin's Member privacy compliance",
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsIdPluginListingsIdListing = os
  .route({
    method: 'PUT',
    path: '/plugins/{idPlugin}/listings/{idListing}',
    summary: "Updating Plugin's Listing",
    description: 'Update an existing listing for your Power-Up',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idPlugin: TrelloIDSchema,
      idListing: TrelloIDSchema,
      description: z
        .string()
        .meta({ description: 'The description to show for the given locale' })
        .exactOptional(),
      locale: z
        .string()
        .meta({ description: 'The locale that this listing should be displayed for.' })
        .exactOptional(),
      overview: z
        .string()
        .meta({ description: 'The overview to show for the given locale.' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name to use for the given locale.' })
        .exactOptional(),
    }),
  )
  .output(PluginListingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
