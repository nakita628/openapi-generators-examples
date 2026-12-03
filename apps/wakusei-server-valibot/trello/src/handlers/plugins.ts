import { os } from '@orpc/server'
import * as v from 'valibot'
import { PluginListingSchema, PluginSchema, TrelloIDSchema } from '../components'

export const getPluginsId = os
  .route({
    method: 'GET',
    path: '/plugins/{id}/',
    summary: 'Get a Plugin',
    description: 'Get plugins',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema }))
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
  .input(v.object({ id: TrelloIDSchema }))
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
    v.object({
      idPlugin: TrelloIDSchema,
      description: v.optional(
        v.pipe(v.string(), v.description('The description to show for the given locale')),
      ),
      locale: v.optional(
        v.pipe(v.string(), v.description('The locale that this listing should be displayed for.')),
      ),
      overview: v.optional(
        v.pipe(v.string(), v.description('The overview to show for the given locale.')),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The name to use for the given locale.'))),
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
  .input(v.object({ id: TrelloIDSchema }))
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
    v.object({
      idPlugin: TrelloIDSchema,
      idListing: TrelloIDSchema,
      description: v.optional(
        v.pipe(v.string(), v.description('The description to show for the given locale')),
      ),
      locale: v.optional(
        v.pipe(v.string(), v.description('The locale that this listing should be displayed for.')),
      ),
      overview: v.optional(
        v.pipe(v.string(), v.description('The overview to show for the given locale.')),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The name to use for the given locale.'))),
    }),
  )
  .output(PluginListingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
