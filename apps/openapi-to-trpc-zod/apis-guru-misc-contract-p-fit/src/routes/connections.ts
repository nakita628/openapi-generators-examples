import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConnectionModelGetSchema,
  ConnectionModelPostSchema,
  RoutingAtomSchema,
} from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure.output(z.array(ConnectionModelGetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postConnections: t.procedure
    .input(ConnectionModelPostSchema)
    .output(ConnectionModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsConnectionId: t.procedure
    .input(z.object({ connection_id: z.string() }))
    .output(ConnectionModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsConnectionId: t.procedure
    .input(z.object({ connection_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsConnectionId: t.procedure
    .input(
      z.object({
        connection_id: z.string(),
        event: z
          .enum([
            'document_predict',
            'document_evaluate',
            'document_text',
            'document_split',
            'document_delete',
          ])
          .meta({ examples: ['document_predict'] }),
        integration: z
          .string()
          .regex(/[A-z0-9]/)
          .length(24)
          .meta({ examples: ['abcdef123456789abcdef123'] }),
        routing: z.array(RoutingAtomSchema).exactOptional(),
        scope: z
          .string()
          .regex(/[A-z0-9]/)
          .length(24)
          .meta({ examples: ['abcdef123456789abcdef123'] })
          .exactOptional(),
        what: z.enum(['original', 'reply_to', 'ready', 'submit']).meta({ examples: ['original'] }),
      }),
    )
    .output(ConnectionModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
