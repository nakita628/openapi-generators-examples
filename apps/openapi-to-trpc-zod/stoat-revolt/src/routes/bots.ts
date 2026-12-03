import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BotWithUserResponseSchema,
  DataCreateBotSchema,
  DiscoverRequestSchema,
  FetchBotResponseSchema,
  FieldsBotSchema,
  IdSchema,
  InviteBotDestinationSchema,
  OwnedBotsResponseSchema,
  PublicBotSchema,
} from '../components'

const t = initTRPC.create()

export const botsRouter = t.router({
  postBotsCreate: t.procedure
    .input(DataCreateBotSchema)
    .output(BotWithUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsTargetInvite: t.procedure
    .input(z.object({ target: IdSchema }))
    .output(PublicBotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsTargetInvite: t.procedure
    .input(
      z.object({
        target: IdSchema,
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .exactOptional(),
        body: InviteBotDestinationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotId: t.procedure
    .input(z.object({ bot_id: IdSchema }))
    .output(FetchBotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotId: t.procedure.input(z.object({ bot_id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchBotsBotId: t.procedure
    .input(
      z.object({
        bot_id: IdSchema,
        name: z
          .string()
          .regex(/^(\p{L}|[\d_.-])+$/u)
          .min(2)
          .max(32)
          .nullable()
          .meta({ description: 'Bot username' })
          .exactOptional(),
        public: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the bot can be added by anyone' })
          .exactOptional(),
        default_permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description: 'The permissions the bot will ask to have upon being invited to a server,',
          })
          .exactOptional(),
        analytics: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Whether analytics should be gathered for this bot\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
          })
          .exactOptional(),
        interactions_url: z
          .string()
          .min(1)
          .max(2048)
          .nullable()
          .meta({ description: 'Interactions URL' })
          .exactOptional(),
        remove: z
          .array(FieldsBotSchema)
          .default([])
          .meta({ description: 'Fields to remove from bot object' })
          .exactOptional(),
      }),
    )
    .output(BotWithUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsMe: t.procedure.output(OwnedBotsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBotsBotIdDiscover: t.procedure
    .input(z.object({ bot_id: IdSchema }))
    .output(DiscoverRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdDiscover: t.procedure.input(z.object({ bot_id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteBotsBotIdDiscover: t.procedure.input(z.object({ bot_id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
