import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CampaignIdSchema,
  LinkDeleteResponseSchema,
  LinkResponseSchema,
  LinkSingleSchema,
  LinksResponseSchema,
  MetadataSchema,
  RedirectLinkSchema,
} from '../components'

export const getLinksLinkId = os
  .route({
    method: 'GET',
    path: '/links/{link_id}',
    tags: ['URL Shortener'],
    summary: 'Retrieve a link',
    description: 'Retrieves a single shortened link.',
    successDescription: 'Returns a single link.',
  })
  .input(z.object({ link_id: z.string() }))
  .output(LinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLinksLinkId = os
  .route({
    method: 'DELETE',
    path: '/links/{link_id}',
    tags: ['URL Shortener'],
    summary: 'Delete Link',
    description: 'Delete the shortened link.',
    successDescription: 'Returns the deleted short link object',
  })
  .input(z.object({ link_id: z.string() }))
  .output(LinkDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLinksLinkId = os
  .route({
    method: 'PATCH',
    path: '/links/{link_id}',
    tags: ['URL Shortener'],
    summary: 'Update a Link',
    description: 'Update any of the properties of a shortened link.',
    successDescription: 'Returns the updated link.',
  })
  .input(
    z.object({
      link_id: z.string(),
      title: z.string().meta({ description: 'The title of the URL.' }).exactOptional(),
      redirect_link: RedirectLinkSchema,
      metadata: MetadataSchema.exactOptional(),
    }),
  )
  .output(LinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLinks = os
  .route({
    method: 'GET',
    path: '/links',
    tags: ['URL Shortener'],
    summary: 'List all links',
    description:
      'Retrieves a list of shortened links. The list is sorted by  creation date, with the most recently created appearing first.',
    successDescription: 'Returns the deleted link object.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [10] })
        .exactOptional(),
      'before/after': z
        .intersection(
          z.object({
            before: z
              .string()
              .meta({
                description:
                  'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
              })
              .exactOptional(),
            after: z
              .string()
              .meta({
                description:
                  'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
              })
              .exactOptional(),
          }),
          z.union([z.any(), z.any()]),
        )
        .exactOptional(),
      campaign_id: CampaignIdSchema.exactOptional(),
      domain_id: z
        .string()
        .regex(/^(dom)_[a-zA-Z0-9]+$/)
        .exactOptional(),
    }),
  )
  .output(LinksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLinks = os
  .route({
    method: 'POST',
    path: '/links',
    tags: ['URL Shortener'],
    summary: 'Create Link',
    description:
      "Given a long URL, shorten your URL either by using a custom domain or Lob's own short domain.",
    successDescription: 'Returns a successfully created link.',
  })
  .input(LinkSingleSchema)
  .output(LinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
