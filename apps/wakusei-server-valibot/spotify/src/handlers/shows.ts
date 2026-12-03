import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  PagingSimplifiedEpisodeObjectSchema,
  ShowObjectSchema,
  SimplifiedShowObjectSchema,
} from '../components'

export const getShowsId = os
  .route({
    method: 'GET',
    path: '/shows/{id}',
    tags: ['Shows'],
    summary: 'Get Show\n',
    description:
      'Get Spotify catalog information for a single show identified by its\nunique Spotify ID.\n',
    successDescription: 'A show',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids)\nfor the show.\n',
        ),
        v.metadata({ examples: ['38bS44xjbVVZ3No3ByF1dJ'] }),
      ),
      market: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          ),
          v.metadata({ examples: ['ES'] }),
        ),
      ),
    }),
  )
  .output(ShowObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShows = os
  .route({
    method: 'GET',
    path: '/shows',
    tags: ['Shows'],
    summary: 'Get Several Shows\n',
    description: 'Get Spotify catalog information for several shows based on their Spotify IDs.\n',
    deprecated: true,
    successDescription: 'A set of shows',
  })
  .input(
    v.object({
      market: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          ),
          v.metadata({ examples: ['ES'] }),
        ),
      ),
      ids: v.pipe(
        v.string(),
        v.description(
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the shows. Maximum: 50 IDs.\n',
        ),
        v.metadata({ examples: ['5CfCWKI5pZ28U0uOzXkDHe,5as3aKmN2k11yfDDDSrvaZ'] }),
      ),
    }),
  )
  .output(v.object({ shows: v.array(SimplifiedShowObjectSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShowsIdEpisodes = os
  .route({
    method: 'GET',
    path: '/shows/{id}/episodes',
    tags: ['Shows', 'Episodes'],
    summary: 'Get Show Episodes\n',
    description:
      'Get Spotify catalog information about an show’s episodes. Optional parameters can be used to limit the number of episodes returned.\n',
    successDescription: 'Pages of episodes',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids)\nfor the show.\n',
        ),
        v.metadata({ examples: ['38bS44xjbVVZ3No3ByF1dJ'] }),
      ),
      market: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          ),
          v.metadata({ examples: ['ES'] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                minimum: 1,
                maximum: 50,
                description:
                  'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
                examples: [10],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '20',
          ),
          v.description(
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
          ),
          v.metadata({ examples: [10], default: 20 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                description:
                  'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
                examples: [5],
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.description(
            'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
          ),
          v.metadata({ examples: [5], default: 0 }),
        ),
      ),
    }),
  )
  .output(PagingSimplifiedEpisodeObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
