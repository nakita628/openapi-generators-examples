import { os } from '@orpc/server'
import { type } from 'arktype'
import { AntiAffinityGroupSchema, OperationSchema } from '../components'

export const getAntiAffinityGroup = os
  .route({
    method: 'GET',
    path: '/anti-affinity-group',
    tags: ['anti-affinity-group'],
    summary: 'List Anti-affinity Groups',
    successDescription: '200',
  })
  .output(type({ 'anti-affinity-groups?': type(AntiAffinityGroupSchema).array() }))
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
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Anti-affinity Group name'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Anti-affinity Group description'),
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
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid') }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
