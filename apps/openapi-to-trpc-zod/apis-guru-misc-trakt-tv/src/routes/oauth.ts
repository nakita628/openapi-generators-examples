import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const oauthRouter = t.router({
  getOauthAuthorize: t.procedure
    .input(
      z.object({
        response_type: z.string(),
        client_id: z.string(),
        redirect_uri: z.string(),
        state: z.string().exactOptional(),
        body: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthDeviceCode: t.procedure
    .input(
      z
        .object({ client_id: z.string().exactOptional() })
        .meta({
          examples: [
            { client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f' },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthDeviceToken: t.procedure
    .input(
      z
        .object({
          client_id: z.string().exactOptional(),
          client_secret: z.string().exactOptional(),
          code: z.string().exactOptional(),
        })
        .meta({
          examples: [
            {
              client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
              client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
              code: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthRevoke: t.procedure
    .input(
      z
        .object({
          client_id: z.string().exactOptional(),
          client_secret: z.string().exactOptional(),
          token: z.string().exactOptional(),
        })
        .meta({
          examples: [
            {
              client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
              client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
              token: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthToken: t.procedure
    .input(
      z
        .object({
          client_id: z.string().exactOptional(),
          client_secret: z.string().exactOptional(),
          grant_type: z.string().exactOptional(),
          redirect_uri: z.string().exactOptional(),
          refresh_token: z.string().exactOptional(),
        })
        .meta({
          examples: [
            {
              client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
              client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
              grant_type: 'refresh_token',
              redirect_uri: 'urn:ietf:wg:oauth:2.0:oob',
              refresh_token: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
