import { os } from '@orpc/server'
import * as v from 'valibot'
import { AntiAffinityGroupSchema, OperationSchema } from '../components'

export const getAntiAffinityGroup = os
  .route({
    method: 'GET',
    path: '/anti-affinity-group',
    tags: ['anti-affinity-group'],
    summary: 'List Anti-affinity Groups',
    successDescription: '200',
  })
  .output(v.partial(v.object({ 'anti-affinity-groups': v.array(AntiAffinityGroupSchema) })))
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
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Anti-affinity Group name'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Anti-affinity Group description'),
        ),
      ),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
