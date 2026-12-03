import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CallListSchema, CallSchema, CallTranscriptTurnSchema } from '../components'

const t = initTRPC.create()

export const callsRouter = t.router({
  getCalls: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
        }),
      ),
    )
    .output(CallListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCallsCallId: t.procedure
    .input(v.object({ call_id: v.string() }))
    .output(CallSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCallsCallIdRecording: t.procedure.input(v.object({ call_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCallsIdTranscript: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(CallTranscriptTurnSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsSearch: t.procedure
    .input(
      v.object({
        conversation_ids: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(20)),
          v.description('A list of conversation ids to fetch calls for. Maximum 20.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          type: v.pipe(v.string(), v.metadata({ examples: ['list'] })),
          data: v.array(
            v.intersect([
              CallSchema,
              v.partial(
                v.object({
                  transcript: v.pipe(
                    v.array(v.any()),
                    v.description('The call transcript if available, otherwise an empty array.'),
                  ),
                  transcript_status: v.pipe(
                    v.nullable(v.string()),
                    v.description('The status of the transcript if available.'),
                  ),
                }),
              ),
            ]),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
