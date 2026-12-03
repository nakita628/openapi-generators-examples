import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JsonObjectSchema } from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  getQuery: t.procedure
    .input(
      v.object({
        term: v.optional(v.string(), ''),
        filters: v.optional(JsonObjectSchema),
        types: v.optional(v.array(v.string())),
        pageCursor: v.optional(v.string()),
        pageLimit: v.optional(v.pipe(v.number(), v.integer())),
        unknown: v.optional(v.record(v.string(), v.any())),
      }),
    )
    .output(
      v.object({
        results: v.array(
          v.strictObject({
            type: v.pipe(v.string(), v.description('The "type" of the given document.')),
            document: v.pipe(
              v.partial(
                v.object({
                  title: v.pipe(
                    v.string(),
                    v.description(
                      'The primary name of the document (e.g. name, title, identifier, etc).',
                    ),
                  ),
                  text: v.pipe(
                    v.string(),
                    v.description(
                      'Free-form text of the document (e.g. description, content, etc).',
                    ),
                  ),
                  location: v.pipe(
                    v.string(),
                    v.description(
                      'The relative or absolute URL of the document (target when a search result is clicked).',
                    ),
                  ),
                }),
              ),
              v.description('The raw value of the document, as indexed.'),
            ),
            highlight: v.optional(
              v.pipe(
                v.object({}),
                v.description(
                  'Optional result highlight. Useful for improving the search result\ndisplay/experience.',
                ),
              ),
            ),
            rank: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Optional result rank, where 1 is the first/top result returned. \nUseful for understanding search effectiveness in analytics.',
                ),
              ),
            ),
          }),
        ),
        nextPageCursor: v.optional(v.string()),
        previousPageCursor: v.optional(v.string()),
        numberOfResults: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
