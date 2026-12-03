import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ObjectTypeEnablementPublicResponseSchema,
  PortalObjectTypeEnablementPublicResponseSchema,
} from './components'

export const contract = {
  getCrmObjectLibrary202609Enablement: oc
    .route({
      method: 'GET',
      path: '/crm/object-library/2026-09/enablement',
      tags: ['Basic'],
      summary: 'Get object activation statuses',
      description:
        "For all object types supporting enablement, returns whether they're enabled or disabled",
      successDescription: 'successful operation',
    })
    .output(PortalObjectTypeEnablementPublicResponseSchema),
  getCrmObjectLibrary202609EnablementObjectTypeId: oc
    .route({
      method: 'GET',
      path: '/crm/object-library/2026-09/enablement/{objectTypeId}',
      tags: ['Basic'],
      summary: 'Get object activation status',
      description: 'Fetch whether object type is enabled',
      successDescription: 'successful operation',
    })
    .input(v.object({ objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(ObjectTypeEnablementPublicResponseSchema),
}
