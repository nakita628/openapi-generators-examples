import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreatePollBodySchema,
  CreatePollResponseSchema,
  EndPollBodySchema,
  EndPollResponseSchema,
  GetPollsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const pollsRouter = t.router({
  getPolls: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        id: v.optional(v.array(v.string())),
        first: v.optional(v.string()),
        after: v.optional(v.string()),
      }),
    )
    .output(GetPollsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPolls: t.procedure
    .input(CreatePollBodySchema)
    .output(CreatePollResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPolls: t.procedure
    .input(EndPollBodySchema)
    .output(EndPollResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
