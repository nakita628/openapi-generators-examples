import { os } from '@orpc/server'
import * as z from 'zod'
import { AntiAffinityGroupSchema, OperationSchema } from '../components'

export const getAntiAffinityGroup = os
  .route({
    method: 'GET',
    path: '/anti-affinity-group',
    tags: ['anti-affinity-group'],
    summary: 'List Anti-affinity Groups',
    successDescription: '200',
  })
  .output(z.object({ 'anti-affinity-groups': z.array(AntiAffinityGroupSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAntiAffinityGroup = os
  .route({
    method: 'POST',
    path: '/anti-affinity-group',
    tags: ['anti-affinity-group'],
    summary: 'Create an Anti-affinity Group',
    successDescription: '200',
  })
  .input(
    z.object({
      name: z.string().min(1).max(255).meta({ description: 'Anti-affinity Group name' }),
      description: z
        .string()
        .max(255)
        .meta({ description: 'Anti-affinity Group description' })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAntiAffinityGroupId = os
  .route({
    method: 'GET',
    path: '/anti-affinity-group/{id}',
    tags: ['anti-affinity-group'],
    summary: 'Retrieve Anti-affinity Group details',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(AntiAffinityGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAntiAffinityGroupId = os
  .route({
    method: 'DELETE',
    path: '/anti-affinity-group/{id}',
    tags: ['anti-affinity-group'],
    summary: 'Delete an Anti-affinity Group',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
