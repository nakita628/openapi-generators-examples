import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const coreNetworksRouter = t.router({
  getCoreNetworks: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListCoreNetworksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreNetworks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreNetworksCoreNetworkId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreNetworksCoreNetworkId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCoreNetworksCoreNetworkId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionId: t.procedure
    .input(
      v.object({
        coreNetworkId: v.pipe(
          v.string(),
          v.regex(/^core-network-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        policyVersionId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(DeleteCoreNetworkPolicyVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdExecute: t.procedure
    .input(
      v.object({
        coreNetworkId: v.pipe(
          v.string(),
          v.regex(/^core-network-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        policyVersionId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ExecuteCoreNetworkChangeSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionId: t.procedure
    .input(
      v.object({
        coreNetworkId: v.pipe(
          v.string(),
          v.regex(/^core-network-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        policyVersionId: v.pipe(v.number(), v.integer()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(GetCoreNetworkChangeEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionId: t.procedure
    .input(
      v.object({
        coreNetworkId: v.pipe(
          v.string(),
          v.regex(/^core-network-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        policyVersionId: v.pipe(v.number(), v.integer()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(GetCoreNetworkChangeSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreNetworksCoreNetworkIdCoreNetworkPolicy: t.procedure
    .input(
      v.object({
        coreNetworkId: v.pipe(
          v.string(),
          v.regex(/^core-network-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        policyVersionId: v.optional(v.pipe(v.number(), v.integer())),
        alias: v.optional(v.picklist(['LIVE', 'LATEST'])),
      }),
    )
    .output(GetCoreNetworkPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreNetworksCoreNetworkIdCoreNetworkPolicy: t.procedure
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
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The ID of a core network policy. '),
          ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreNetworksCoreNetworkIdCoreNetworkPolicyVersions: t.procedure
    .input(
      v.object({
        coreNetworkId: v.pipe(
          v.string(),
          v.regex(/^core-network-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListCoreNetworkPolicyVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdRestore: t.procedure
    .input(
      v.object({
        coreNetworkId: v.pipe(
          v.string(),
          v.regex(/^core-network-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
        policyVersionId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(RestoreCoreNetworkPolicyVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
