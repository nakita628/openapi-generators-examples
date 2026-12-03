import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getDescription: oc.route({
    method: 'GET',
    path: '/description',
    tags: ['Description'],
    summary: 'OpenSearch description document',
    successDescription: 'Open Search Description',
  }),
  getQuery: oc
    .route({
      method: 'GET',
      path: '/query',
      tags: ['Query'],
      summary: 'Search results',
      successDescription: 'Search results',
    })
    .input(
      v.object({
        q: v.string(),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        subdomains: v.optional(v.string()),
        inUrlPrefixes: v.optional(v.string()),
      }),
    ),
  getQueryExtension: oc
    .route({
      method: 'GET',
      path: '/query.{extension}',
      tags: ['Query'],
      summary: 'Search results',
      successDescription: 'Search results',
    })
    .input(
      v.object({
        extension: v.picklist(['atom', 'rss', 'html', 'json']),
        q: v.string(),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        subdomains: v.optional(v.string()),
        inUrlPrefixes: v.optional(v.string()),
      }),
    ),
}
