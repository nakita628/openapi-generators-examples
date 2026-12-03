import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateCoreNetworkResponseSchema,
  DeleteCoreNetworkPolicyVersionResponseSchema,
  DeleteCoreNetworkResponseSchema,
  ExecuteCoreNetworkChangeSetResponseSchema,
  GetCoreNetworkChangeEventsResponseSchema,
  GetCoreNetworkChangeSetResponseSchema,
  GetCoreNetworkPolicyResponseSchema,
  GetCoreNetworkResponseSchema,
  ListCoreNetworkPolicyVersionsResponseSchema,
  ListCoreNetworksResponseSchema,
  PutCoreNetworkPolicyResponseSchema,
  RestoreCoreNetworkPolicyVersionResponseSchema,
  TagSchema,
  UpdateCoreNetworkResponseSchema,
} from '../components'

export const getCoreNetworks = os
  .route({
    method: 'GET',
    path: '/core-networks',
    description: 'Returns a list of owned and shared core networks.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(2048)
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListCoreNetworksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreNetworks = os
  .route({
    method: 'POST',
    path: '/core-networks',
    description:
      'Creates a core network as part of your global network, and optionally, with a core network policy.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GlobalNetworkId: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(50)
        .meta({
          description: 'The ID of the global network that a core network will be a part of. ',
        }),
      Description: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(256)
        .meta({ description: 'The description of a core network.' })
        .exactOptional(),
      Tags: z
        .array(TagSchema)
        .meta({ description: 'Key-value tags associated with a core network request.' })
        .exactOptional(),
      PolicyDocument: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(10000000)
        .meta({ description: 'The policy document for creating a core network.' })
        .exactOptional(),
      ClientToken: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(256)
        .meta({ description: 'The client token associated with a core network request.' })
        .exactOptional(),
    }),
  )
  .output(CreateCoreNetworkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreNetworksCoreNetworkId = os
  .route({
    method: 'GET',
    path: '/core-networks/{coreNetworkId}',
    description: 'Returns information about the LIVE policy for a core network.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      coreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
    }),
  )
  .output(GetCoreNetworkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCoreNetworksCoreNetworkId = os
  .route({
    method: 'DELETE',
    path: '/core-networks/{coreNetworkId}',
    description:
      'Deletes a core network along with all core network policies. This can only be done if there are no attachments on a core network.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      coreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
    }),
  )
  .output(DeleteCoreNetworkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCoreNetworksCoreNetworkId = os
  .route({
    method: 'PATCH',
    path: '/core-networks/{coreNetworkId}',
    description: 'Updates the description of a core network.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      coreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
      Description: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(256)
        .meta({ description: 'The description of the update.' })
        .exactOptional(),
    }),
  )
  .output(UpdateCoreNetworkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionId = os
  .route({
    method: 'DELETE',
    path: '/core-networks/{coreNetworkId}/core-network-policy-versions/{policyVersionId}',
    description:
      "Deletes a policy version from a core network. You can't delete the current LIVE policy.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      coreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
      policyVersionId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(DeleteCoreNetworkPolicyVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdExecute = os
  .route({
    method: 'POST',
    path: '/core-networks/{coreNetworkId}/core-network-change-sets/{policyVersionId}/execute',
    description:
      'Executes a change set on your core network. Deploys changes globally based on the policy submitted..',
    successDescription: 'Success',
  })
  .input(
    z.object({
      coreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
      policyVersionId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ExecuteCoreNetworkChangeSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionId = os
  .route({
    method: 'GET',
    path: '/core-networks/{coreNetworkId}/core-network-change-events/{policyVersionId}',
    description: 'Returns information about a core network change event.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      coreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
      policyVersionId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(2048)
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(GetCoreNetworkChangeEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionId = os
  .route({
    method: 'GET',
    path: '/core-networks/{coreNetworkId}/core-network-change-sets/{policyVersionId}',
    description:
      'Returns a change set between the LIVE core network policy and a submitted policy.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      coreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
      policyVersionId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(2048)
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(GetCoreNetworkChangeSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreNetworksCoreNetworkIdCoreNetworkPolicy = os
  .route({
    method: 'GET',
    path: '/core-networks/{coreNetworkId}/core-network-policy',
    description:
      'Returns details about a core network policy. You can get details about your current live policy or any previous policy version.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      coreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
      policyVersionId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      alias: z.enum(['LIVE', 'LATEST']).exactOptional(),
    }),
  )
  .output(GetCoreNetworkPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreNetworksCoreNetworkIdCoreNetworkPolicy = os
  .route({
    method: 'POST',
    path: '/core-networks/{coreNetworkId}/core-network-policy',
    description:
      'Creates a new, immutable version of a core network policy. A subsequent change set is created showing the differences between the LIVE policy and the submitted policy.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      coreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
      PolicyDocument: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(10000000)
        .meta({ description: 'The policy document.' }),
      Description: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(256)
        .meta({ description: 'a core network policy description.' })
        .exactOptional(),
      LatestVersionId: z
        .int()
        .meta({ description: 'The ID of a core network policy. ' })
        .exactOptional(),
      ClientToken: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(256)
        .meta({ description: 'The client token associated with the request.' })
        .exactOptional(),
    }),
  )
  .output(PutCoreNetworkPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoreNetworksCoreNetworkIdCoreNetworkPolicyVersions = os
  .route({
    method: 'GET',
    path: '/core-networks/{coreNetworkId}/core-network-policy-versions',
    description: 'Returns a list of core network policy versions.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      coreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(2048)
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListCoreNetworkPolicyVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdRestore = os
  .route({
    method: 'POST',
    path: '/core-networks/{coreNetworkId}/core-network-policy-versions/{policyVersionId}/restore',
    description:
      'Restores a previous policy version as a new, immutable version of a core network policy. A subsequent change set is created showing the differences between the LIVE policy and restored policy.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      coreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
      policyVersionId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(RestoreCoreNetworkPolicyVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
