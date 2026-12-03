import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SystemNodesCountResponseSchema,
  SystemStatusSchema,
  SystemSystemInfoResponseSchema,
  SystemVersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const systemRouter = t.router({
  getSystemInfo: t.procedure
    .output(Schema.toStandardSchemaV1(SystemSystemInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemNodes: t.procedure
    .output(Schema.toStandardSchemaV1(SystemNodesCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemStatus: t.procedure.output(Schema.toStandardSchemaV1(SystemStatusSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemUpgrade: t.procedure
    .output(Schema.toStandardSchemaV1(SystemStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemVersion: t.procedure
    .output(Schema.toStandardSchemaV1(SystemVersionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
