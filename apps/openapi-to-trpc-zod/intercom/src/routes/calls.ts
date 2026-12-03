import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CallListSchema, CallSchema, CallTranscriptTurnSchema } from '../components'

const t = initTRPC.create()

export const callsRouter = t.router({
  getCalls: t.procedure
    .input(
      z.object({ page: z.int().exactOptional(), per_page: z.int().min(1).max(25).exactOptional() }),
    )
    .output(CallListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCallsCallId: t.procedure
    .input(z.object({ call_id: z.string() }))
    .output(CallSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCallsCallIdRecording: t.procedure.input(z.object({ call_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCallsIdTranscript: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(CallTranscriptTurnSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsSearch: t.procedure
    .input(
      z.object({
        conversation_ids: z
          .array(z.string())
          .min(1)
          .max(20)
          .meta({ description: 'A list of conversation ids to fetch calls for. Maximum 20.' }),
      }),
    )
    .output(
      z.object({
        type: z
          .string()
          .meta({ examples: ['list'] })
          .exactOptional(),
        data: z
          .array(
            z.intersection(
              CallSchema,
              z.object({
                transcript: z
                  .array(z.any())
                  .meta({
                    description: 'The call transcript if available, otherwise an empty array.',
                  })
                  .exactOptional(),
                transcript_status: z
                  .string()
                  .nullable()
                  .meta({ description: 'The status of the transcript if available.' })
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
