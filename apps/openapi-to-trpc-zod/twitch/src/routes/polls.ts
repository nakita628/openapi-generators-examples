import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        broadcaster_id: z.string(),
        id: z.array(z.string()).exactOptional(),
        first: z.string().exactOptional(),
        after: z.string().exactOptional(),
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
