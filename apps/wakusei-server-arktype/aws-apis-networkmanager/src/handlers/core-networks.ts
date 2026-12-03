import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'nextToken?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      GlobalNetworkId: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The ID of the global network that a core network will be a part of. '),
      'Description?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The description of a core network.'),
      'Tags?': type(TagSchema)
        .array()
        .describe('Key-value tags associated with a core network request.'),
      'PolicyDocument?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) => [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'),
        )
        .describe('The policy document for creating a core network.'),
      'ClientToken?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The client token associated with a core network request.'),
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
    type({
      coreNetworkId: type('string')
        .and(/^core-network-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
    type({
      coreNetworkId: type('string')
        .and(/^core-network-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
    type({
      coreNetworkId: type('string')
        .and(/^core-network-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'Description?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The description of the update.'),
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
    type({
      coreNetworkId: type('string')
        .and(/^core-network-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      policyVersionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      coreNetworkId: type('string')
        .and(/^core-network-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      policyVersionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      coreNetworkId: type('string')
        .and(/^core-network-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      policyVersionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'nextToken?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      coreNetworkId: type('string')
        .and(/^core-network-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      policyVersionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'nextToken?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      coreNetworkId: type('string')
        .and(/^core-network-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'policyVersionId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'alias?': type("'LIVE' | 'LATEST'"),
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
    type({
      coreNetworkId: type('string')
        .and(/^core-network-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      PolicyDocument: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) => [...data].length <= 10000000 || ctx.mustBe('at most 10000000 characters'),
        )
        .describe('The policy document.'),
      'Description?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('a core network policy description.'),
      'LatestVersionId?': type('number.integer').describe('The ID of a core network policy. '),
      'ClientToken?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The client token associated with the request.'),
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
    type({
      coreNetworkId: type('string')
        .and(/^core-network-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'nextToken?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      coreNetworkId: type('string')
        .and(/^core-network-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      policyVersionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(RestoreCoreNetworkPolicyVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
