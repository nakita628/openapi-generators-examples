import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OperationSchema, ReverseDnsRecordSchema } from '../components'

const t = initTRPC.create()

export const reverseDnsRouter = t.router({
  getReverseDnsElasticIpId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ReverseDnsRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReverseDnsElasticIpId: t.procedure
    .input(z.object({ id: z.uuid(), 'domain-name': z.string().min(1).max(253).exactOptional() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReverseDnsElasticIpId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReverseDnsInstanceId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ReverseDnsRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReverseDnsInstanceId: t.procedure
    .input(z.object({ id: z.uuid(), 'domain-name': z.string().min(1).max(253).exactOptional() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReverseDnsInstanceId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
