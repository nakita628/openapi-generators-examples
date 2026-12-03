import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LegacyChatRequestSchema } from '../components'

const t = initTRPC.create()

export const agentsRouter = t.router({
  postAgentsServerSessionsSessionIdChat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ session_id: Schema.String, body: LegacyChatRequestSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
