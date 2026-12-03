import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1BannersId: t.procedure
    .input(z.object({ id: z.string(), platform: z.string() }))
    .output(
      z.object({
        banners: z.array(z.object({})).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Banners: t.procedure
    .input(z.object({ platform: z.string() }))
    .output(
      z.object({
        banners: z.array(z.object({})).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1BannersDismiss: t.procedure
    .input(
      z.object({
        bannerId: z
          .string()
          .meta({
            description: 'The banner ID that you want to dismiss.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PushGet: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        data: z
          .object({
            message: z
              .object({
                _id: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
                md: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z
                        .array(
                          z.object({
                            type: z.string().exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                _updatedAt: z.string().exactOptional(),
              })
              .exactOptional(),
            notification: z
              .object({
                from: z.string().exactOptional(),
                badge: z.int().exactOptional(),
                sound: z.string().exactOptional(),
                priority: z.int().exactOptional(),
                title: z.string().exactOptional(),
                text: z.string().exactOptional(),
                payload: z
                  .object({
                    host: z.string().exactOptional(),
                    messageId: z.string().exactOptional(),
                    notificationType: z.string().exactOptional(),
                    rid: z.string().exactOptional(),
                    sender: z
                      .object({
                        _id: z.string().exactOptional(),
                        username: z.string().exactOptional(),
                        name: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    senderName: z.string().exactOptional(),
                    type: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                userId: z.string().exactOptional(),
                notId: z.int().exactOptional(),
                gcm: z
                  .object({ style: z.string().exactOptional(), image: z.string().exactOptional() })
                  .exactOptional(),
                apn: z.object({ category: z.string().exactOptional() }).exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PushToken: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({ description: 'Optional existing push token document ID to update.' })
          .exactOptional(),
        type: z.string().meta({ description: 'The possible values are `apn` or `gcm`.' }),
        value: z.string().meta({ description: 'The token value.' }),
        appName: z
          .string()
          .meta({ description: 'The name of the application to associate the token with.' }),
        voipToken: z
          .string()
          .meta({
            description:
              'Optional iOS VoIP (PushKit) token. Stored as a separate document; not returned in the response.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            tokenType: z
              .string()
              .meta({ description: 'The token type: `apn`, `gcm`, or `voip`.' })
              .exactOptional(),
            tokenValue: z.string().meta({ description: 'The device token.' }).exactOptional(),
            appName: z.string().exactOptional(),
            userId: z.string().exactOptional(),
            enabled: z.boolean().exactOptional(),
            createdAt: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            _id: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PushToken: t.procedure
    .input(z.object({ token: z.string().exactOptional() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PushInfo: t.procedure
    .output(
      z.object({
        pushGatewayEnabled: z.boolean().exactOptional(),
        defaultPushGateway: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PushTest: t.procedure
    .output(
      z.object({
        tokensCount: z
          .int()
          .meta({ description: 'The number of devices to which the test notification was sent.' }),
        message: z
          .string()
          .meta({ description: 'The translation key for the test result message.' }),
        params: z
          .array(z.int())
          .meta({ description: 'Values used to format the translated result message.' }),
        success: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
