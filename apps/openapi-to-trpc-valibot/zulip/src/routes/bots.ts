import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JsonSuccessBaseSchema } from '../components'

const t = initTRPC.create()

export const botsRouter = t.router({
  getBotsBotIdApiKey: t.procedure
    .input(v.object({ bot_id: v.pipe(v.number(), v.integer()) }))
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              api_key: v.pipe(v.string(), v.description('The API key for the bot.\n')),
            }),
          ),
          v.metadata({
            examples: [{ msg: '', result: 'success', api_key: 'hkA04ZYcqXKalvYMA8OeXSfzUOLrtbZv' }],
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdApiKeyRegenerate: t.procedure
    .input(v.object({ bot_id: v.pipe(v.number(), v.integer()) }))
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              api_key: v.pipe(v.string(), v.description('The new API key for the bot.\n')),
            }),
          ),
          v.metadata({
            examples: [{ msg: '', result: 'success', api_key: 'hkA04ZYcqXKalvYMA8OeXSfzUOLrtbZv' }],
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
