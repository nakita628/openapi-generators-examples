import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Clips: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.object({}),
          page: v.object({}),
          sort: v.picklist([
            'created_at',
            '-created_at',
            'original_created_at',
            '-original_created_at',
            'name',
            '-name',
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Clips: t.procedure
    .input(
      v.object({
        data: v.object({
          attributes: v.object({
            end_time: v.pipe(v.number(), v.metadata({ examples: [12.3] })),
            media_id: v.pipe(
              v.string(),
              v.metadata({ examples: ['9b9a2e82-5b47-4f59-831d-4c239824b983'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['Example New Clip'] })),
            start_time: v.pipe(v.number(), v.metadata({ examples: [10.1] })),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClipsId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1ClipsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.partial(
            v.object({
              end_time: v.pipe(v.number(), v.metadata({ examples: [12.3] })),
              name: v.pipe(v.string(), v.metadata({ examples: ['Example Clip'] })),
              start_time: v.pipe(v.number(), v.metadata({ examples: [10.1] })),
            }),
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ClipsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DirectUploads: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Medias: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.object({}),
          page: v.object({}),
          sort: v.picklist([
            'created_at',
            '-created_at',
            'original_created_at',
            '-original_created_at',
            'name',
            '-name',
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Medias: t.procedure
    .input(
      v.object({
        data: v.object({
          attributes: v.partial(
            v.object({
              description: v.pipe(v.string(), v.metadata({ examples: ['Video description'] })),
              name: v.pipe(v.string(), v.metadata({ examples: ['Video name'] })),
              source_url: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    '(required if importing a video from a source url) https://archive.org/download/SF143/SF143_512kb.mp4',
                  ],
                }),
              ),
              upload_id: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    '(required if uploading a local file) ey399vjdkdjf0jslcjd0wjc0ujffj3432lo23kk2o22',
                  ],
                }),
              ),
            }),
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediasId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1MediasId: t.procedure
    .input(
      v.object({
        id: v.string(),
        data: v.object({
          attributes: v.partial(
            v.object({
              description: v.pipe(
                v.string(),
                v.metadata({
                  examples: ['Writing by Sam Denby; Research by Sam Denby and Tristan Purdy'],
                }),
              ),
              name: v.pipe(
                v.string(),
                v.metadata({ examples: ['Why Electric Planes are Inevitably Coming'] }),
              ),
            }),
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MediasId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1WebhookSubscriptions: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.object({}),
          sort: v.picklist([
            'created_at',
            '-created_at',
            'original_created_at',
            '-original_created_at',
            'name',
            '-name',
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WebhookSubscriptions: t.procedure
    .input(
      v.object({
        data: v.object({
          attributes: v.object({
            subscribed_events: v.optional(
              v.pipe(v.array(v.any()), v.metadata({ examples: [['media.processing_finished']] })),
            ),
            url: v.pipe(
              v.string(),
              v.metadata({ examples: ['https://example.com/contentgroove_webhooks/12345'] }),
            ),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WebhookSubscriptionsId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1WebhookSubscriptionsId: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
