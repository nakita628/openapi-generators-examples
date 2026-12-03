import { initTRPC, TRPCError } from '@trpc/server'
import {
  PGServiceDatabaseMetadataQueryResponseSchema,
  PGServiceMetadataValidateRequestBodySchema,
  PGServiceMetadataValidateResponseSchema,
  PGServiceQueryValidateRequestBodySchema,
  PGServiceQueryValidateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const pgRouter = t.router({
  getPgDatabaseMetadataQuery: t.procedure
    .output(PGServiceDatabaseMetadataQueryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPgQueryMetadataValidate: t.procedure
    .input(PGServiceMetadataValidateRequestBodySchema)
    .output(PGServiceMetadataValidateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPgQueryValidate: t.procedure
    .input(PGServiceQueryValidateRequestBodySchema)
    .output(PGServiceQueryValidateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
