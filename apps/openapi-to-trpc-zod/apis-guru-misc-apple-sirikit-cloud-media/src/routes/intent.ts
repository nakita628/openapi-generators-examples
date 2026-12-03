import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.array(AddMediaIntentHandlingInvocationSchema))
    .output(z.array(AddMediaIntentHandlingInvocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntentPlayMedia: t.procedure
    .input(z.array(PlayMediaIntentHandlingInvocationSchema))
    .output(z.array(PlayMediaIntentHandlingInvocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntentUpdateMediaAffinity: t.procedure
    .input(z.array(UpdateMediaAffinityIntentHandlingInvocationSchema))
    .output(z.array(UpdateMediaAffinityIntentHandlingInvocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
