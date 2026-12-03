import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ConnectSessionInputSchema,
  ConnectSessionReconnectInputSchema,
  ConnectSessionSchema,
} from '../components'

const t = initTRPC.create()

export const connectRouter = t.router({
  postConnectSessions: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectSessionInputSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: ConnectSessionSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectSessionsReconnect: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectSessionReconnectInputSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: ConnectSessionSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectSession: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: ConnectSessionSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectSession: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
