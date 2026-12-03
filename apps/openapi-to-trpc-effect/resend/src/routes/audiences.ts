import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateAudienceOptionsSchema,
  CreateAudienceResponseSuccessSchema,
  GetAudienceResponseSuccessSchema,
  ListAudiencesResponseSuccessSchema,
  RemoveAudienceResponseSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const audiencesRouter = t.router({
  getAudiences: t.procedure
    .output(Schema.toStandardSchemaV1(ListAudiencesResponseSuccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAudiences: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAudienceOptionsSchema))
    .output(Schema.toStandardSchemaV1(CreateAudienceResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAudiencesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetAudienceResponseSuccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAudiencesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RemoveAudienceResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
