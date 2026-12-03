import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CallBatchResponseSchema,
  CallSchema,
  CreateCallDTOSchema,
  DeleteCallDTOSchema,
} from '../components'

const t = initTRPC.create()

export const callRouter = t.router({
  getCall: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        assistantId: z.string().exactOptional(),
        phoneNumberId: z.string().exactOptional(),
        limit: z.number().min(0).max(1000).exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(CallSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCall: t.procedure
    .input(CreateCallDTOSchema)
    .output(z.xor([CallSchema, CallBatchResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCallId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(CallSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCallId: t.procedure
    .input(DeleteCallDTOSchema)
    .output(CallSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCallId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .max(40)
          .meta({
            description: 'This is the name of the call. This is just for your own reference.',
          })
          .exactOptional(),
      }),
    )
    .output(CallSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCallIdMonoRecording: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCallIdStereoRecording: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCallIdVideoRecording: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCallIdCustomerRecording: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCallIdAssistantRecording: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCallIdPcap: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCallIdCallLogs: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
