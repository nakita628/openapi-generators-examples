import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ link_id: v.string() }))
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
  .input(v.object({ link_id: v.string() }))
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
    v.object({
      link_id: v.string(),
      title: v.optional(v.pipe(v.string(), v.description('The title of the URL.'))),
      redirect_link: RedirectLinkSchema,
      metadata: v.optional(MetadataSchema),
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      'before/after': v.optional(
        v.intersect([
          v.partial(
            v.object({
              before: v.pipe(
                v.string(),
                v.description(
                  'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                ),
              ),
              after: v.pipe(
                v.string(),
                v.description(
                  'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                ),
              ),
            }),
          ),
          v.union([v.any(), v.any()]),
        ]),
      ),
      campaign_id: v.optional(CampaignIdSchema),
      domain_id: v.optional(v.pipe(v.string(), v.regex(/^(dom)_[a-zA-Z0-9]+$/))),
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
