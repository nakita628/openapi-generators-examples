import { initTRPC, TRPCError } from '@trpc/server'
import {
  InstitutionsGetByIdRequestSchema,
  InstitutionsGetByIdResponseSchema,
  InstitutionsGetRequestSchema,
  InstitutionsGetResponseSchema,
  InstitutionsSearchRequestSchema,
  InstitutionsSearchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const institutionsRouter = t.router({
  postInstitutionsGet: t.procedure
    .input(InstitutionsGetRequestSchema)
    .output(InstitutionsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstitutionsSearch: t.procedure
    .input(InstitutionsSearchRequestSchema)
    .output(InstitutionsSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstitutionsGetById: t.procedure
    .input(InstitutionsGetByIdRequestSchema)
    .output(InstitutionsGetByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
