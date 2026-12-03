import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JsonObjectSchema } from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  getQuery: t.procedure
    .input(
      z.object({
        term: z.string().default('').exactOptional(),
        filters: JsonObjectSchema.exactOptional(),
        types: z.array(z.string()).exactOptional(),
        pageCursor: z.string().exactOptional(),
        pageLimit: z.int().exactOptional(),
        unknown: z.record(z.string(), z.any()).exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z.array(
          z.strictObject({
            type: z.string().meta({ description: 'The "type" of the given document.' }),
            document: z
              .object({
                title: z
                  .string()
                  .meta({
                    description:
                      'The primary name of the document (e.g. name, title, identifier, etc).',
                  })
                  .exactOptional(),
                text: z
                  .string()
                  .meta({
                    description: 'Free-form text of the document (e.g. description, content, etc).',
                  })
                  .exactOptional(),
                location: z
                  .string()
                  .meta({
                    description:
                      'The relative or absolute URL of the document (target when a search result is clicked).',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The raw value of the document, as indexed.' }),
            highlight: z
              .object({})
              .meta({
                description:
                  'Optional result highlight. Useful for improving the search result\ndisplay/experience.',
              })
              .exactOptional(),
            rank: z
              .int()
              .meta({
                description:
                  'Optional result rank, where 1 is the first/top result returned. \nUseful for understanding search effectiveness in analytics.',
              })
              .exactOptional(),
          }),
        ),
        nextPageCursor: z.string().exactOptional(),
        previousPageCursor: z.string().exactOptional(),
        numberOfResults: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
