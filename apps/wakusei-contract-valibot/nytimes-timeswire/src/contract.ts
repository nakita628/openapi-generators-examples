import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ArticleSchema } from './components'

export const contract = {
  getContentJson: oc
    .route({ method: 'GET', path: '/content.json', successDescription: 'An array of Articles' })
    .input(v.object({ url: v.string() }))
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          num_results: v.pipe(v.number(), v.integer()),
          results: v.array(ArticleSchema),
          status: v.string(),
        }),
      ),
    ),
  getContentSourceSectionJson: oc
    .route({
      method: 'GET',
      path: '/content/{source}/{section}.json',
      successDescription: 'An array of Articles',
    })
    .input(
      v.object({
        source: v.picklist(['all', 'nyt', 'iht']),
        section: v.string(),
        limit: v.optional(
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
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          num_results: v.pipe(v.number(), v.integer()),
          results: v.array(ArticleSchema),
          status: v.string(),
        }),
      ),
    ),
  getContentSourceSectionTimePeriodJson: oc
    .route({
      method: 'GET',
      path: '/content/{source}/{section}/{time-period}.json',
      successDescription: 'An array of Articles',
    })
    .input(
      v.object({
        source: v.picklist(['all', 'nyt', 'iht']),
        section: v.string(),
        'time-period': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        limit: v.optional(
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
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          num_results: v.pipe(v.number(), v.integer()),
          results: v.array(ArticleSchema),
          status: v.string(),
        }),
      ),
    ),
}
