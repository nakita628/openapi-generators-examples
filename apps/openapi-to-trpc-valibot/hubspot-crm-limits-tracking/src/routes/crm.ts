import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          fromObjectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
          toObjectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        }),
      ),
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
    .input(v.object({ fromObjectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeId: t.procedure
    .input(
      v.object({
        fromObjectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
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
