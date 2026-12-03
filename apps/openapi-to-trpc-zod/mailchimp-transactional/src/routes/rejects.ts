import { initTRPC, TRPCError } from '@trpc/server'
import {
  RejectsAddRequestSchema,
  RejectsAddResponseSchema,
  RejectsAddSmsRequestSchema,
  RejectsDeleteRequestSchema,
  RejectsDeleteResponseSchema,
  RejectsDeleteSmsRequestSchema,
  RejectsListRequestSchema,
  RejectsListResponseSchema,
  RejectsListSmsRequestSchema,
  RejectsListSmsResponseSchema,
  RejectsSmsRejectSchema,
} from '../components'

const t = initTRPC.create()

export const rejectsRouter = t.router({
  postRejectsAdd: t.procedure
    .input(RejectsAddRequestSchema)
    .output(RejectsAddResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRejectsAddSms: t.procedure
    .input(RejectsAddSmsRequestSchema)
    .output(RejectsSmsRejectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRejectsList: t.procedure
    .input(RejectsListRequestSchema)
    .output(RejectsListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRejectsListSms: t.procedure
    .input(RejectsListSmsRequestSchema)
    .output(RejectsListSmsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRejectsDelete: t.procedure
    .input(RejectsDeleteRequestSchema)
    .output(RejectsDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRejectsDeleteSms: t.procedure
    .input(RejectsDeleteSmsRequestSchema)
    .output(RejectsSmsRejectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
