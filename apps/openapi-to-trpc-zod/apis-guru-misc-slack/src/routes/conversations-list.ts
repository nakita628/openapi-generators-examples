import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

const t = initTRPC.create()

export const conversationsListRouter = t.router({
  getConversationsList: t.procedure
    .input(
      z.object({
        token: z.string().exactOptional(),
        exclude_archived: z.boolean().exactOptional(),
        types: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .strictObject({
          channels: z
            .array(ObjsConversationSchema)
            .refine((val) => new Set(val).size === val.length),
          ok: DefsOkTrueSchema,
          response_metadata: z.strictObject({ next_cursor: z.string() }).exactOptional(),
        })
        .meta({ description: 'Schema for successful response from conversations.list method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
