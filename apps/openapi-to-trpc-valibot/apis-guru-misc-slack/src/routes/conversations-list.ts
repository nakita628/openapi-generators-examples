import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

const t = initTRPC.create()

export const conversationsListRouter = t.router({
  getConversationsList: t.procedure
    .input(
      v.partial(
        v.object({
          token: v.string(),
          exclude_archived: v.boolean(),
          types: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          cursor: v.string(),
        }),
      ),
    )
    .output(
      v.pipe(
        v.strictObject({
          channels: v.pipe(
            v.array(ObjsConversationSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
          ok: DefsOkTrueSchema,
          response_metadata: v.optional(v.strictObject({ next_cursor: v.string() })),
        }),
        v.description('Schema for successful response from conversations.list method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
