import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResPrfIdSchema, ResourceProofEditableSchema } from '../components'

const t = initTRPC.create()

export const resourceProofsRouter = t.router({
  getResourceProofsResPrfId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ res_prf_id: ResPrfIdSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourceProofsResPrfId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          res_prf_id: ResPrfIdSchema,
          template_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The template ID to associate with the resource proof.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourceProofs: t.procedure
    .input(Schema.toStandardSchemaV1(ResourceProofEditableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
