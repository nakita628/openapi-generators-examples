import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const _20140605Router = t.router({
  post20140605EventsXAmzClientContext: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          events: Schema.Array(EventSchema).annotate({
            description: 'An array of Event JSON objects',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
