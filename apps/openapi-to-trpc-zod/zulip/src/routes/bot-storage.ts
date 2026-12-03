import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JsonSuccessBaseSchema, JsonSuccessSchema } from '../components'

const t = initTRPC.create()

export const botStorageRouter = t.router({
  getBotStorage: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            storage: z
              .record(
                z.string(),
                z
                  .string()
                  .meta({ description: '`{key}`: The stored string value for this key.\n' }),
              )
              .meta({
                description:
                  'A dictionary with string key-value pairs of\ndata stored for the bot user.\n\nIf the `keys` parameter was passed, then only\nthe key-value pairs matching the list of keys\nwill be returned.\n',
              })
              .exactOptional(),
          })
          .meta({ examples: [{ result: 'success', msg: '', storage: { foo: 'bar' } }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotStorage: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteBotStorage: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
