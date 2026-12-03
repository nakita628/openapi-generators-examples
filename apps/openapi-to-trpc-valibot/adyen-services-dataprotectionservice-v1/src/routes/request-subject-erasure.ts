import { initTRPC, TRPCError } from '@trpc/server'
import {
  SubjectErasureByPspReferenceRequestSchema,
  SubjectErasureResponseSchema,
} from '../components'

const t = initTRPC.create()

export const requestSubjectErasureRouter = t.router({
  postRequestSubjectErasure: t.procedure
    .input(SubjectErasureByPspReferenceRequestSchema)
    .output(SubjectErasureResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
