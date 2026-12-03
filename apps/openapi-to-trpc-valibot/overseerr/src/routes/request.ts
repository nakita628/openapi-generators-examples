import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MediaRequestSchema, PageInfoSchema } from '../components'

const t = initTRPC.create()

export const requestRouter = t.router({
  getRequest: t.procedure
    .input(
      v.object({
        take: v.optional(v.pipe(v.nullable(v.number()), v.metadata({ examples: [20] }))),
        skip: v.optional(v.pipe(v.nullable(v.number()), v.metadata({ examples: [0] }))),
        filter: v.optional(
          v.nullable(
            v.picklist([
              'all',
              'approved',
              'available',
              'pending',
              'processing',
              'unavailable',
              'failed',
              'deleted',
              'completed',
            ]),
          ),
        ),
        sort: v.optional(v.picklist(['added', 'modified']), 'added'),
        requestedBy: v.optional(v.pipe(v.nullable(v.number()), v.metadata({ examples: [1] }))),
      }),
    )
    .output(v.partial(v.object({ pageInfo: PageInfoSchema, results: v.array(MediaRequestSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequest: t.procedure
    .input(
      v.object({
        mediaType: v.pipe(v.picklist(['movie', 'tv']), v.metadata({ examples: ['movie'] })),
        mediaId: v.pipe(v.number(), v.metadata({ examples: [123] })),
        tvdbId: v.optional(v.pipe(v.number(), v.metadata({ examples: [123] }))),
        seasons: v.optional(
          v.union([v.array(v.pipe(v.number(), v.minValue(0))), v.literal('all')]),
        ),
        is4k: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        serverId: v.optional(v.number()),
        profileId: v.optional(v.number()),
        rootFolder: v.optional(v.string()),
        languageProfileId: v.optional(v.number()),
        userId: v.optional(v.nullable(v.number())),
      }),
    )
    .output(MediaRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestCount: t.procedure
    .output(
      v.partial(
        v.object({
          total: v.number(),
          movie: v.number(),
          tv: v.number(),
          pending: v.number(),
          approved: v.number(),
          declined: v.number(),
          processing: v.number(),
          available: v.number(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestRequestId: t.procedure
    .input(v.object({ requestId: v.string() }))
    .output(MediaRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRequestRequestId: t.procedure
    .input(
      v.object({
        requestId: v.string(),
        mediaType: v.picklist(['movie', 'tv']),
        seasons: v.optional(v.array(v.pipe(v.number(), v.minValue(0)))),
        is4k: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        serverId: v.optional(v.number()),
        profileId: v.optional(v.number()),
        rootFolder: v.optional(v.string()),
        languageProfileId: v.optional(v.number()),
        userId: v.optional(v.nullable(v.number())),
      }),
    )
    .output(MediaRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRequestRequestId: t.procedure.input(v.object({ requestId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRequestRequestIdRetry: t.procedure
    .input(v.object({ requestId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .output(MediaRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequestRequestIdStatus: t.procedure
    .input(
      v.object({
        requestId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        status: v.picklist(['approve', 'decline']),
      }),
    )
    .output(MediaRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
