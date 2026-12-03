import { os } from '@orpc/server'
import {
  LifecycleManyToOneRequestSchema,
  LifecycleOneToOneRequestSchema,
  PlanningLevelDataDtoSchema,
} from '../components'

export const postLifecycleManyToOne = os
  .route({
    method: 'POST',
    path: '/lifecycle/many-to-one',
    tags: ['Product Lifecycle Management'],
    summary: 'Map from old product to new product to create artifical history',
    description:
      'Supports the creation of artificial startup history for new products, based on a flexible mapping of old to new. This is an Enterprise feature.',
    successDescription: 'Success',
  })
  .input(LifecycleManyToOneRequestSchema)
  .output(PlanningLevelDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLifecycleOneToOne = os
  .route({
    method: 'POST',
    path: '/lifecycle/one-to-one',
    tags: ['Product Lifecycle Management'],
    summary: 'Map from old product to new product to create artifical history',
    description:
      'Supports the creation of artificial startup history for new products, based on a flexible mapping of old to new. This is an Enterprise feature.',
    successDescription: 'Success',
  })
  .input(LifecycleOneToOneRequestSchema)
  .output(PlanningLevelDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
