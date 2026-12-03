import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AddMediaIntentHandlingInvocationResponseSchema,
  AddMediaIntentHandlingInvocationSchema,
  PlayMediaIntentHandlingInvocationResponseSchema,
  PlayMediaIntentHandlingInvocationSchema,
  UpdateMediaAffinityIntentHandlingInvocationResponseSchema,
  UpdateMediaAffinityIntentHandlingInvocationSchema,
} from '../components'

const t = initTRPC.create()

export const intentRouter = t.router({
  postIntentAddMedia: t.procedure
    .input(v.array(AddMediaIntentHandlingInvocationSchema))
    .output(v.array(AddMediaIntentHandlingInvocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntentPlayMedia: t.procedure
    .input(v.array(PlayMediaIntentHandlingInvocationSchema))
    .output(v.array(PlayMediaIntentHandlingInvocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntentUpdateMediaAffinity: t.procedure
    .input(v.array(UpdateMediaAffinityIntentHandlingInvocationSchema))
    .output(v.array(UpdateMediaAffinityIntentHandlingInvocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
