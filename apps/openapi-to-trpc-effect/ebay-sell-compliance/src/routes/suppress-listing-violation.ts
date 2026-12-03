import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SuppressViolationRequestSchema } from '../components'

const t = initTRPC.create()

export const suppressListingViolationRouter = t.router({
  postSuppressListingViolation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        SuppressViolationRequestSchema.annotate({
          description: 'This type is the base request type of the SuppressViolation method.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
