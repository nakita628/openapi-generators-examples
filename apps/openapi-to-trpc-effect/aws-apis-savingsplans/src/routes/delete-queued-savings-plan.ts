import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteQueuedSavingsPlanResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteQueuedSavingsPlanRouter = t.router({
  postDeleteQueuedSavingsPlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          savingsPlanId: Schema.String.annotate({ description: 'The ID of the Savings Plan.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteQueuedSavingsPlanResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
