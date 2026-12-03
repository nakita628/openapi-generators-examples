import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1BannersId: t.procedure
    .input(v.object({ id: v.string(), platform: v.string() }))
    .output(
      v.partial(v.object({ banners: v.array(v.partial(v.object({}))), success: v.boolean() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Banners: t.procedure
    .input(v.object({ platform: v.string() }))
    .output(
      v.partial(v.object({ banners: v.array(v.partial(v.object({}))), success: v.boolean() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BannersDismiss: t.procedure
    .input(
      v.object({
        bannerId: v.pipe(
          v.string(),
          v.description('The banner ID that you want to dismiss.'),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PushGet: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              message: v.partial(
                v.object({
                  _id: v.string(),
                  rid: v.string(),
                  msg: v.string(),
                  ts: v.string(),
                  u: v.partial(
                    v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                  ),
                  urls: v.array(v.partial(v.object({}))),
                  mentions: v.array(v.partial(v.object({}))),
                  channels: v.array(v.partial(v.object({}))),
                  md: v.array(
                    v.partial(
                      v.object({
                        type: v.string(),
                        value: v.array(
                          v.partial(v.object({ type: v.string(), value: v.string() })),
                        ),
                      }),
                    ),
                  ),
                  _updatedAt: v.string(),
                }),
              ),
              notification: v.partial(
                v.object({
                  from: v.string(),
                  badge: v.pipe(v.number(), v.integer()),
                  sound: v.string(),
                  priority: v.pipe(v.number(), v.integer()),
                  title: v.string(),
                  text: v.string(),
                  payload: v.partial(
                    v.object({
                      host: v.string(),
                      messageId: v.string(),
                      notificationType: v.string(),
                      rid: v.string(),
                      sender: v.partial(
                        v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                      ),
                      senderName: v.string(),
                      type: v.string(),
                      name: v.string(),
                    }),
                  ),
                  userId: v.string(),
                  notId: v.pipe(v.number(), v.integer()),
                  gcm: v.partial(v.object({ style: v.string(), image: v.string() })),
                  apn: v.partial(v.object({ category: v.string() })),
                }),
              ),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PushToken: t.procedure
    .input(
      v.object({
        id: v.optional(
          v.pipe(v.string(), v.description('Optional existing push token document ID to update.')),
        ),
        type: v.pipe(v.string(), v.description('The possible values are `apn` or `gcm`.')),
        value: v.pipe(v.string(), v.description('The token value.')),
        appName: v.pipe(
          v.string(),
          v.description('The name of the application to associate the token with.'),
        ),
        voipToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional iOS VoIP (PushKit) token. Stored as a separate document; not returned in the response.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              tokenType: v.pipe(
                v.string(),
                v.description('The token type: `apn`, `gcm`, or `voip`.'),
              ),
              tokenValue: v.pipe(v.string(), v.description('The device token.')),
              appName: v.string(),
              userId: v.string(),
              enabled: v.boolean(),
              createdAt: v.string(),
              _updatedAt: v.string(),
              _id: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PushToken: t.procedure
    .input(v.partial(v.object({ token: v.string() })))
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PushInfo: t.procedure
    .output(
      v.partial(
        v.object({
          pushGatewayEnabled: v.boolean(),
          defaultPushGateway: v.boolean(),
          success: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PushTest: t.procedure
    .output(
      v.object({
        tokensCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of devices to which the test notification was sent.'),
        ),
        message: v.pipe(
          v.string(),
          v.description('The translation key for the test result message.'),
        ),
        params: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('Values used to format the translated result message.'),
        ),
        success: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
