import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(InstitutionsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(InstitutionsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstitutionsGetById: t.procedure
    .input(Schema.toStandardSchemaV1(InstitutionsGetByIdRequestSchema))
    .output(Schema.toStandardSchemaV1(InstitutionsGetByIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstitutionsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(InstitutionsSearchRequestSchema))
    .output(Schema.toStandardSchemaV1(InstitutionsSearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
