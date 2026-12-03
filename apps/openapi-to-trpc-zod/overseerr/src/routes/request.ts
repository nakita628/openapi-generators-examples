import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MediaRequestSchema, PageInfoSchema } from '../components'

const t = initTRPC.create()

export const requestRouter = t.router({
  getRequest: t.procedure
    .input(
      z.object({
        take: z
          .number()
          .nullable()
          .meta({ examples: [20] })
          .exactOptional(),
        skip: z
          .number()
          .nullable()
          .meta({ examples: [0] })
          .exactOptional(),
        filter: z
          .enum([
            'all',
            'approved',
            'available',
            'pending',
            'processing',
            'unavailable',
            'failed',
            'deleted',
            'completed',
          ])
          .nullable()
          .exactOptional(),
        sort: z.enum(['added', 'modified']).default('added').exactOptional(),
        requestedBy: z
          .number()
          .nullable()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        pageInfo: PageInfoSchema.exactOptional(),
        results: z.array(MediaRequestSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequest: t.procedure
    .input(
      z.object({
        mediaType: z.enum(['movie', 'tv']).meta({ examples: ['movie'] }),
        mediaId: z.number().meta({ examples: [123] }),
        tvdbId: z
          .number()
          .meta({ examples: [123] })
          .exactOptional(),
        seasons: z.xor([z.array(z.number().min(0)), z.literal('all')]).exactOptional(),
        is4k: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        serverId: z.number().exactOptional(),
        profileId: z.number().exactOptional(),
        rootFolder: z.string().exactOptional(),
        languageProfileId: z.number().exactOptional(),
        userId: z.number().nullable().exactOptional(),
      }),
    )
    .output(MediaRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestCount: t.procedure
    .output(
      z.object({
        total: z.number().exactOptional(),
        movie: z.number().exactOptional(),
        tv: z.number().exactOptional(),
        pending: z.number().exactOptional(),
        approved: z.number().exactOptional(),
        declined: z.number().exactOptional(),
        processing: z.number().exactOptional(),
        available: z.number().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestRequestId: t.procedure
    .input(z.object({ requestId: z.string() }))
    .output(MediaRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRequestRequestId: t.procedure
    .input(
      z.object({
        requestId: z.string(),
        mediaType: z.enum(['movie', 'tv']),
        seasons: z.array(z.number().min(0)).exactOptional(),
        is4k: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        serverId: z.number().exactOptional(),
        profileId: z.number().exactOptional(),
        rootFolder: z.string().exactOptional(),
        languageProfileId: z.number().exactOptional(),
        userId: z.number().nullable().exactOptional(),
      }),
    )
    .output(MediaRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRequestRequestId: t.procedure.input(z.object({ requestId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRequestRequestIdRetry: t.procedure
    .input(z.object({ requestId: z.string().meta({ examples: ['1'] }) }))
    .output(MediaRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequestRequestIdStatus: t.procedure
    .input(
      z.object({
        requestId: z.string().meta({ examples: ['1'] }),
        status: z.enum(['approve', 'decline']),
      }),
    )
    .output(MediaRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
