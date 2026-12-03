import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Clips: t.procedure
    .input(
      z.object({
        filter: z.object({}).exactOptional(),
        page: z.object({}).exactOptional(),
        sort: z
          .enum([
            'created_at',
            '-created_at',
            'original_created_at',
            '-original_created_at',
            'name',
            '-name',
          ])
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Clips: t.procedure
    .input(
      z.object({
        data: z.object({
          attributes: z.object({
            end_time: z.number().meta({ examples: [12.3] }),
            media_id: z.string().meta({ examples: ['9b9a2e82-5b47-4f59-831d-4c239824b983'] }),
            name: z.string().meta({ examples: ['Example New Clip'] }),
            start_time: z.number().meta({ examples: [10.1] }),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClipsId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1ClipsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z.object({
            end_time: z
              .number()
              .meta({ examples: [12.3] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Example Clip'] })
              .exactOptional(),
            start_time: z
              .number()
              .meta({ examples: [10.1] })
              .exactOptional(),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ClipsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DirectUploads: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Medias: t.procedure
    .input(
      z.object({
        filter: z.object({}).exactOptional(),
        page: z.object({}).exactOptional(),
        sort: z
          .enum([
            'created_at',
            '-created_at',
            'original_created_at',
            '-original_created_at',
            'name',
            '-name',
          ])
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Medias: t.procedure
    .input(
      z.object({
        data: z.object({
          attributes: z.object({
            description: z
              .string()
              .meta({ examples: ['Video description'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Video name'] })
              .exactOptional(),
            source_url: z
              .string()
              .meta({
                examples: [
                  '(required if importing a video from a source url) https://archive.org/download/SF143/SF143_512kb.mp4',
                ],
              })
              .exactOptional(),
            upload_id: z
              .string()
              .meta({
                examples: [
                  '(required if uploading a local file) ey399vjdkdjf0jslcjd0wjc0ujffj3432lo23kk2o22',
                ],
              })
              .exactOptional(),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediasId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1MediasId: t.procedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          attributes: z.object({
            description: z
              .string()
              .meta({ examples: ['Writing by Sam Denby; Research by Sam Denby and Tristan Purdy'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Why Electric Planes are Inevitably Coming'] })
              .exactOptional(),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MediasId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1WebhookSubscriptions: t.procedure
    .input(
      z.object({
        filter: z.object({}).exactOptional(),
        sort: z
          .enum([
            'created_at',
            '-created_at',
            'original_created_at',
            '-original_created_at',
            'name',
            '-name',
          ])
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WebhookSubscriptions: t.procedure
    .input(
      z.object({
        data: z.object({
          attributes: z.object({
            subscribed_events: z
              .array(z.any())
              .meta({ examples: [['media.processing_finished']] })
              .exactOptional(),
            url: z
              .string()
              .meta({ examples: ['https://example.com/contentgroove_webhooks/12345'] }),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WebhookSubscriptionsId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1WebhookSubscriptionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
