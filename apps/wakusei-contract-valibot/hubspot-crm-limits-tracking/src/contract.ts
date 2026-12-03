import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getCrmLimits202609AssociationsLabels: oc
    .route({
      method: 'GET',
      path: '/crm/limits/2026-09/associations/labels',
      tags: ['Basic'],
      summary: 'Read association label limits',
      description: 'Returns limits and usage for custom association labels',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        fromObjectTypeId: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        toObjectTypeId: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(CollectionResponseAssociationLabelLimitResponseNoPagingSchema),
  getCrmLimits202609AssociationsRecordsFrom: oc
    .route({
      method: 'GET',
      path: '/crm/limits/2026-09/associations/records/from',
      tags: ['Basic'],
      summary: 'Read record association limits',
      description: 'Returns objects with records approaching or at association limits',
      successDescription: 'successful operation',
    })
    .output(CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema),
  getCrmLimits202609AssociationsRecordsFromObjectTypeIdTo: oc
    .route({
      method: 'GET',
      path: '/crm/limits/2026-09/associations/records/{fromObjectTypeId}/to',
      tags: ['Basic'],
      summary: 'Read record association limits from an object',
      description:
        'Returns objects for which the from object has records approaching or at association limits',
      successDescription: 'successful operation',
    })
    .input(v.object({ fromObjectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema),
  getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeId: oc
    .route({
      method: 'GET',
      path: '/crm/limits/2026-09/associations/records/{fromObjectTypeId}/{toObjectTypeId}',
      tags: ['Basic'],
      summary: 'Read record association limits between two objects',
      description: 'Returns records approaching or at association limits between two objects',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        fromObjectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        toObjectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(AssociationRecordLimitResponseSchema),
  getCrmLimits202609CalculatedProperties: oc
    .route({
      method: 'GET',
      path: '/crm/limits/2026-09/calculated-properties',
      tags: ['Basic'],
      summary: 'Read calculation property limits',
      description: 'Returns overall limit and per object usage for calculated properties',
      successDescription: 'successful operation',
    })
    .output(CalculatedPropertyLimitResponseSchema),
  getCrmLimits202609CustomObjectTypes: oc
    .route({
      method: 'GET',
      path: '/crm/limits/2026-09/custom-object-types',
      tags: ['Basic'],
      summary: 'Read custom object limits',
      description: 'Returns limits and usage for custom object schemas',
      successDescription: 'successful operation',
    })
    .output(CustomObjectLimitResponseSchema),
  getCrmLimits202609CustomProperties: oc
    .route({
      method: 'GET',
      path: '/crm/limits/2026-09/custom-properties',
      tags: ['Basic'],
      summary: 'Read custom property limits',
      description: 'Returns limits and usage per object for custom properties',
      successDescription: 'successful operation',
    })
    .output(CustomPropertyLimitResponseSchema),
  getCrmLimits202609Pipelines: oc
    .route({
      method: 'GET',
      path: '/crm/limits/2026-09/pipelines',
      tags: ['Basic'],
      summary: 'Read pipeline limits',
      description: 'Returns limits and usage per object for pipelines',
      successDescription: 'successful operation',
    })
    .output(PipelineLimitResponseSchema),
  getCrmLimits202609Records: oc
    .route({
      method: 'GET',
      path: '/crm/limits/2026-09/records',
      tags: ['Basic'],
      summary: 'Read record limits',
      description: 'Returns limits and usage per object for records',
      successDescription: 'successful operation',
    })
    .output(RecordLimitResponseSchema),
}
