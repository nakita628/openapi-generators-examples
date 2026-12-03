import { os } from '@orpc/server'
import * as v from 'valibot'
import { DedicatedIPPOSTSchema, DedicatedIPSchema } from '../components'

export const getDedicatedIps = os
  .route({
    method: 'GET',
    path: '/dedicated-ips',
    tags: ['Dedicated IPs'],
    summary: 'List dedicated IPs',
    description: 'List dedicated IP sets for a workspace.\n',
  })
  .input(v.object({ ownerId: v.string(), environmentId: v.optional(v.string()) }))
  .output(v.array(DedicatedIPSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDedicatedIps = os
  .route({
    method: 'POST',
    path: '/dedicated-ips',
    tags: ['Dedicated IPs'],
    summary: 'Create dedicated IP set',
    description:
      'Create a dedicated IP set. Provisioning an IP set is asynchronous. The response returns immediately with `status: CREATING` and `ips: []`. When provisioning completes, status changes to `RUNNING` and `ips` contains your assigned addresses.\n\nIf `environmentIds` is omitted or empty, this IP set applies to all services in the workspace in the selected region. Otherwise, it applies only to services in the listed environments in that region.\n',
    successStatus: 201,
  })
  .input(DedicatedIPPOSTSchema)
  .output(DedicatedIPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDedicatedIpsDedicatedIpId = os
  .route({
    method: 'GET',
    path: '/dedicated-ips/{dedicatedIpId}',
    tags: ['Dedicated IPs'],
    summary: 'Retrieve dedicated IP set',
    description: 'Retrieve the dedicated IP set with the provided ID.',
  })
  .input(v.object({ dedicatedIpId: v.string() }))
  .output(DedicatedIPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDedicatedIpsDedicatedIpId = os
  .route({
    method: 'DELETE',
    path: '/dedicated-ips/{dedicatedIpId}',
    tags: ['Dedicated IPs'],
    summary: 'Delete dedicated IP set',
    description: 'Delete the dedicated IP set with the provided ID.\n',
    successStatus: 204,
    successDescription: 'Dedicated IP deleted',
  })
  .input(v.object({ dedicatedIpId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDedicatedIpsDedicatedIpId = os
  .route({
    method: 'PATCH',
    path: '/dedicated-ips/{dedicatedIpId}',
    tags: ['Dedicated IPs'],
    summary: 'Update dedicated IP set',
    description:
      'Update the dedicated IP set with the provided ID. All fields are optional. Omitted fields are left unchanged. To switch from environment-scoped to workspace-scoped, provide `environmentIds: []`.\n',
  })
  .input(
    v.object({
      dedicatedIpId: v.string(),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      environmentIds: v.optional(v.array(v.string())),
    }),
  )
  .output(DedicatedIPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
