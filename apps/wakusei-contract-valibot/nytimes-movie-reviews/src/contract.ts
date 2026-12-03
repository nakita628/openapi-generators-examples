import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { CriticSchema, MovieSchema } from './components'

export const contract = {
  getCriticsResourceTypeJson: oc
    .route({
      method: 'GET',
      path: '/critics/{resource-type}.json',
      successDescription: 'An array of Movie Critics',
    })
    .input(v.object({ 'resource-type': v.string() }))
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          num_results: v.pipe(v.number(), v.integer()),
          results: v.array(CriticSchema),
          status: v.string(),
        }),
      ),
    ),
  getReviewsSearchJson: oc
    .route({
      method: 'GET',
      path: '/reviews/search.json',
      successDescription: 'An array of Movies',
    })
    .input(
      v.object({
        query: v.optional(v.string()),
        'critics-pick': v.optional(v.picklist(['Y', 'N'])),
        reviewer: v.optional(v.string()),
        'publication-date': v.optional(v.string()),
        'opening-date': v.optional(v.string()),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        order: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          num_results: v.pipe(v.number(), v.integer()),
          results: v.array(MovieSchema),
          status: v.string(),
        }),
      ),
    ),
  getReviewsResourceTypeJson: oc
    .route({
      method: 'GET',
      path: '/reviews/{resource-type}.json',
      successDescription: 'An array of Movies',
    })
    .input(
      v.object({
        'resource-type': v.picklist(['all', 'picks']),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        order: v.optional(
          v.optional(
            v.picklist(['by-title', 'by-publication-date', 'by-opening-date']),
            'by-publication-date',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          num_results: v.pipe(v.number(), v.integer()),
          results: v.array(MovieSchema),
          status: v.string(),
        }),
      ),
    ),
}
