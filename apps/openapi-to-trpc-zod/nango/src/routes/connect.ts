import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConnectSessionInputSchema,
  ConnectSessionReconnectInputSchema,
  ConnectSessionSchema,
} from '../components'

const t = initTRPC.create()

export const connectRouter = t.router({
  postConnectSessions: t.procedure
    .input(ConnectSessionInputSchema)
    .output(z.object({ data: ConnectSessionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectSessionsReconnect: t.procedure
    .input(ConnectSessionReconnectInputSchema)
    .output(z.object({ data: ConnectSessionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectSession: t.procedure.output(z.object({ data: ConnectSessionSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteConnectSession: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
