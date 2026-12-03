import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ link_id: type('string') }))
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
  .input(type({ link_id: type('string') }))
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
    type({
      link_id: type('string'),
      'title?': type('string').describe('The title of the URL.'),
      redirect_link: RedirectLinkSchema,
      'metadata?': MetadataSchema,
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'before/after?': type(
        type({
          'before?': type('string').describe(
            'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
          ),
          'after?': type('string').describe(
            'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
          ),
        }),
      ).and('unknown | unknown'),
      'campaign_id?': CampaignIdSchema,
      'domain_id?': type('string').and(/^(dom)_[a-zA-Z0-9]+$/),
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
