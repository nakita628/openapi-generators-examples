import { os } from '@orpc/server'
import * as v from 'valibot'
import { FindPlacesModelSchema, LanguageSchema } from '../components'

export const getFindPlacesPrefix = os
  .route({
    method: 'GET',
    path: '/find_places_prefix',
    tags: ['Location endpoints'],
    summary: 'Prefix search for places. Useful for autocomplete forms.',
    description:
      '## Search for places by prefix\n\nYou can use this endpoint to obtain `place_id` of the location you want, to be used in `point` endpoint. The response also contains detailed information about the location, such as coordinates, timezone and the country the place belongs to.\n\nUnlike the `/find_places` endpoint, you should only specify the prefix of the place you are looking for. This is particularly useful for autocomplete forms. You can search for cities, mountains, lakes, countries, ZIP codes, etc. The response can contain multiple places, sorted by relevance. You can then identify the one you want by coordinates, country, or the administrative area.\n',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      text: v.pipe(v.string(), v.description('Place name or ZIP code')),
      language: v.optional(
        v.pipe(
          v.optional(LanguageSchema, 'en'),
          v.description(
            'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
          ),
        ),
      ),
      key: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
          ),
        ),
      ),
    }),
  )
  .output(v.array(FindPlacesModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
