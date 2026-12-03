import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ObjectTypeEnablementPublicResponseSchema,
  PortalObjectTypeEnablementPublicResponseSchema,
} from '../components'

export const getCrmObjectLibrary202609Enablement = os
  .route({
    method: 'GET',
    path: '/crm/object-library/2026-09/enablement',
    tags: ['Basic'],
    summary: 'Get object activation statuses',
    description:
      "For all object types supporting enablement, returns whether they're enabled or disabled",
    successDescription: 'successful operation',
  })
  .output(PortalObjectTypeEnablementPublicResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmObjectLibrary202609EnablementObjectTypeId = os
  .route({
    method: 'GET',
    path: '/crm/object-library/2026-09/enablement/{objectTypeId}',
    tags: ['Basic'],
    summary: 'Get object activation status',
    description: 'Fetch whether object type is enabled',
    successDescription: 'successful operation',
  })
  .input(v.object({ objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .output(ObjectTypeEnablementPublicResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
