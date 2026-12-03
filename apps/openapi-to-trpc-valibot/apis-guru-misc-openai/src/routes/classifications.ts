import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateClassificationRequestSchema,
  CreateClassificationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const classificationsRouter = t.router({
  postClassifications: t.procedure
    .input(CreateClassificationRequestSchema)
    .output(CreateClassificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
