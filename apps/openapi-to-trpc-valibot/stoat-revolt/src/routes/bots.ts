import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ target: IdSchema }))
    .output(PublicBotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBotsTargetInvite: t.procedure
    .input(
      v.object({
        target: IdSchema,
        permissions: v.optional(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
        ),
        body: InviteBotDestinationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBotsBotId: t.procedure
    .input(v.object({ bot_id: IdSchema }))
    .output(FetchBotResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBotsBotId: t.procedure.input(v.object({ bot_id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchBotsBotId: t.procedure
    .input(
      v.object({
        bot_id: IdSchema,
        name: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(\p{L}|[\d_.-])+$/u),
                v.minCodePoints(2),
                v.maxCodePoints(32),
              ),
            ),
            v.description('Bot username'),
          ),
        ),
        public: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description('Whether the bot can be added by anyone')),
        ),
        default_permissions: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description(
              'The permissions the bot will ask to have upon being invited to a server,',
            ),
          ),
        ),
        analytics: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether analytics should be gathered for this bot\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
            ),
          ),
        ),
        interactions_url: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
            v.description('Interactions URL'),
          ),
        ),
        remove: v.pipe(
          v.optional(v.array(FieldsBotSchema), []),
          v.description('Fields to remove from bot object'),
        ),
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
    .input(v.object({ bot_id: IdSchema }))
    .output(DiscoverRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBotsBotIdDiscover: t.procedure.input(v.object({ bot_id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteBotsBotIdDiscover: t.procedure.input(v.object({ bot_id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
