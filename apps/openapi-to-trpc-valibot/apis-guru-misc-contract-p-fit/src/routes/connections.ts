import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConnectionModelGetSchema,
  ConnectionModelPostSchema,
  RoutingAtomSchema,
} from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure.output(v.array(ConnectionModelGetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postConnections: t.procedure
    .input(ConnectionModelPostSchema)
    .output(ConnectionModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsConnectionId: t.procedure
    .input(v.object({ connection_id: v.string() }))
    .output(ConnectionModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsConnectionId: t.procedure
    .input(v.object({ connection_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsConnectionId: t.procedure
    .input(
      v.object({
        connection_id: v.string(),
        event: v.pipe(
          v.picklist([
            'document_predict',
            'document_evaluate',
            'document_text',
            'document_split',
            'document_delete',
          ]),
          v.metadata({ examples: ['document_predict'] }),
        ),
        integration: v.pipe(
          v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
          v.metadata({ examples: ['abcdef123456789abcdef123'] }),
        ),
        routing: v.optional(v.array(RoutingAtomSchema)),
        scope: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[A-z0-9]/), v.codePoints(24)),
            v.metadata({ examples: ['abcdef123456789abcdef123'] }),
          ),
        ),
        what: v.pipe(
          v.picklist(['original', 'reply_to', 'ready', 'submit']),
          v.metadata({ examples: ['original'] }),
        ),
      }),
    )
    .output(ConnectionModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
