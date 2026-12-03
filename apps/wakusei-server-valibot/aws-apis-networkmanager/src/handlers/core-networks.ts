import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
      ),
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
    v.object({
      GlobalNetworkId: v.pipe(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(50)),
        v.description('The ID of the global network that a core network will be a part of. '),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description('The description of a core network.'),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.array(TagSchema),
          v.description('Key-value tags associated with a core network request.'),
        ),
      ),
      PolicyDocument: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(10000000)),
          v.description('The policy document for creating a core network.'),
        ),
      ),
      ClientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description('The client token associated with a core network request.'),
        ),
      ),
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
    v.object({
      coreNetworkId: v.pipe(
        v.string(),
        v.regex(/^core-network-([0-9a-f]{8,17})$/),
        v.minCodePoints(0),
        v.maxCodePoints(50),
      ),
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
    v.object({
      coreNetworkId: v.pipe(
        v.string(),
        v.regex(/^core-network-([0-9a-f]{8,17})$/),
        v.minCodePoints(0),
        v.maxCodePoints(50),
      ),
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
    v.object({
      coreNetworkId: v.pipe(
        v.string(),
        v.regex(/^core-network-([0-9a-f]{8,17})$/),
        v.minCodePoints(0),
        v.maxCodePoints(50),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description('The description of the update.'),
        ),
      ),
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
    v.object({
      coreNetworkId: v.pipe(
        v.string(),
        v.regex(/^core-network-([0-9a-f]{8,17})$/),
        v.minCodePoints(0),
        v.maxCodePoints(50),
      ),
      policyVersionId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      coreNetworkId: v.pipe(
        v.string(),
        v.regex(/^core-network-([0-9a-f]{8,17})$/),
        v.minCodePoints(0),
        v.maxCodePoints(50),
      ),
      policyVersionId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      coreNetworkId: v.pipe(
        v.string(),
        v.regex(/^core-network-([0-9a-f]{8,17})$/),
        v.minCodePoints(0),
        v.maxCodePoints(50),
      ),
      policyVersionId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
      ),
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
    v.object({
      coreNetworkId: v.pipe(
        v.string(),
        v.regex(/^core-network-([0-9a-f]{8,17})$/),
        v.minCodePoints(0),
        v.maxCodePoints(50),
      ),
      policyVersionId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
      ),
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
    v.object({
      coreNetworkId: v.pipe(
        v.string(),
        v.regex(/^core-network-([0-9a-f]{8,17})$/),
        v.minCodePoints(0),
        v.maxCodePoints(50),
      ),
      policyVersionId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      alias: v.optional(v.picklist(['LIVE', 'LATEST'])),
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
    v.object({
      coreNetworkId: v.pipe(
        v.string(),
        v.regex(/^core-network-([0-9a-f]{8,17})$/),
        v.minCodePoints(0),
        v.maxCodePoints(50),
      ),
      PolicyDocument: v.pipe(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(10000000)),
        v.description('The policy document.'),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description('a core network policy description.'),
        ),
      ),
      LatestVersionId: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of a core network policy. ')),
      ),
      ClientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description('The client token associated with the request.'),
        ),
      ),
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
    v.object({
      coreNetworkId: v.pipe(
        v.string(),
        v.regex(/^core-network-([0-9a-f]{8,17})$/),
        v.minCodePoints(0),
        v.maxCodePoints(50),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
      ),
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
    v.object({
      coreNetworkId: v.pipe(
        v.string(),
        v.regex(/^core-network-([0-9a-f]{8,17})$/),
        v.minCodePoints(0),
        v.maxCodePoints(50),
      ),
      policyVersionId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(RestoreCoreNetworkPolicyVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
