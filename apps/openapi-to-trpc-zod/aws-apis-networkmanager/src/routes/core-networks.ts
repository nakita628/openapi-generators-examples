import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const coreNetworksRouter = t.router({
  getCoreNetworks: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(500).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreNetworks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreNetworksCoreNetworkId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreNetworksCoreNetworkId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCoreNetworksCoreNetworkId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionId: t.procedure
    .input(
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
        policyVersionId: z.int(),
      }),
    )
    .output(DeleteCoreNetworkPolicyVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdExecute: t.procedure
    .input(
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
        policyVersionId: z.int(),
      }),
    )
    .output(ExecuteCoreNetworkChangeSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionId: t.procedure
    .input(
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
        policyVersionId: z.int(),
        maxResults: z.int().min(1).max(500).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionId: t.procedure
    .input(
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
        policyVersionId: z.int(),
        maxResults: z.int().min(1).max(500).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreNetworksCoreNetworkIdCoreNetworkPolicy: t.procedure
    .input(
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
        policyVersionId: z.int().exactOptional(),
        alias: z.enum(['LIVE', 'LATEST']).exactOptional(),
      }),
    )
    .output(GetCoreNetworkPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreNetworksCoreNetworkIdCoreNetworkPolicy: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreNetworksCoreNetworkIdCoreNetworkPolicyVersions: t.procedure
    .input(
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
        maxResults: z.int().min(1).max(500).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdRestore: t.procedure
    .input(
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
        policyVersionId: z.int(),
      }),
    )
    .output(RestoreCoreNetworkPolicyVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
