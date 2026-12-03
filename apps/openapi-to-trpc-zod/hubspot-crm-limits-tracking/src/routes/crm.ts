import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssociationRecordLimitResponseSchema,
  CalculatedPropertyLimitResponseSchema,
  CollectionResponseAssociationLabelLimitResponseNoPagingSchema,
  CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema,
  CustomObjectLimitResponseSchema,
  CustomPropertyLimitResponseSchema,
  PipelineLimitResponseSchema,
  RecordLimitResponseSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmLimits202609AssociationsLabels: t.procedure
    .input(
      z.object({
        fromObjectTypeId: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        toObjectTypeId: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseAssociationLabelLimitResponseNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609AssociationsRecordsFrom: t.procedure
    .output(CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609AssociationsRecordsFromObjectTypeIdTo: t.procedure
    .input(z.object({ fromObjectTypeId: z.string().meta({ examples: [null] }) }))
    .output(CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeId: t.procedure
    .input(
      z.object({
        fromObjectTypeId: z.string().meta({ examples: [null] }),
        toObjectTypeId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(AssociationRecordLimitResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609CalculatedProperties: t.procedure
    .output(CalculatedPropertyLimitResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609CustomObjectTypes: t.procedure
    .output(CustomObjectLimitResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609CustomProperties: t.procedure
    .output(CustomPropertyLimitResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609Pipelines: t.procedure.output(PipelineLimitResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCrmLimits202609Records: t.procedure.output(RecordLimitResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
