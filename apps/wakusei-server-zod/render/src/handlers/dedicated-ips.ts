import { os } from '@orpc/server'
import * as z from 'zod'
import { DedicatedIPPOSTSchema, DedicatedIPSchema } from '../components'

export const getDedicatedIps = os
  .route({
    method: 'GET',
    path: '/dedicated-ips',
    tags: ['Dedicated IPs'],
    summary: 'List dedicated IPs',
    description: 'List dedicated IP sets for a workspace.\n',
  })
  .input(z.object({ ownerId: z.string(), environmentId: z.string().exactOptional() }))
  .output(z.array(DedicatedIPSchema))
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
  .input(z.object({ dedicatedIpId: z.string() }))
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
  .input(z.object({ dedicatedIpId: z.string() }))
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
    z.object({
      dedicatedIpId: z.string(),
      name: z.string().exactOptional(),
      description: z.string().exactOptional(),
      environmentIds: z.array(z.string()).exactOptional(),
    }),
  )
  .output(DedicatedIPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
