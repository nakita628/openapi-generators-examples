import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConnectSessionInputSchema,
  ConnectSessionReconnectInputSchema,
  ConnectSessionSchema,
} from '../components'

const t = initTRPC.create()

export const connectRouter = t.router({
  postConnectSessions: t.procedure
    .input(ConnectSessionInputSchema)
    .output(v.object({ data: ConnectSessionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectSessionsReconnect: t.procedure
    .input(ConnectSessionReconnectInputSchema)
    .output(v.object({ data: ConnectSessionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectSession: t.procedure.output(v.object({ data: ConnectSessionSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteConnectSession: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
