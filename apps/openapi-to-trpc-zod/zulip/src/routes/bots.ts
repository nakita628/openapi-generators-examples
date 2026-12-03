import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JsonSuccessBaseSchema } from '../components'

const t = initTRPC.create()

export const botsRouter = t.router({
  getBotsBotIdApiKey: t.procedure
    .input(z.object({ bot_id: z.int() }))
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            api_key: z.string().meta({ description: 'The API key for the bot.\n' }).exactOptional(),
          })
          .meta({
            examples: [{ msg: '', result: 'success', api_key: 'hkA04ZYcqXKalvYMA8OeXSfzUOLrtbZv' }],
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsBotIdApiKeyRegenerate: t.procedure
    .input(z.object({ bot_id: z.int() }))
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            api_key: z
              .string()
              .meta({ description: 'The new API key for the bot.\n' })
              .exactOptional(),
          })
          .meta({
            examples: [{ msg: '', result: 'success', api_key: 'hkA04ZYcqXKalvYMA8OeXSfzUOLrtbZv' }],
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
