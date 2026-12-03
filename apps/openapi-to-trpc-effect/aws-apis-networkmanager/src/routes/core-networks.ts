import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCoreNetworksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreNetworks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          GlobalNetworkId: Schema.String.check(
            Schema.isPattern(/[\s\S]*/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description: 'The ID of the global network that a core network will be a part of. ',
          }),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The description of a core network.' }),
          ),
          Tags: Schema.optionalKey(
            Schema.Array(TagSchema).annotate({
              description: 'Key-value tags associated with a core network request.',
            }),
          ),
          PolicyDocument: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000000, {
                expected: 'a string of at most 10000000 characters',
              }),
            ).annotate({ description: 'The policy document for creating a core network.' }),
          ),
          ClientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The client token associated with a core network request.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateCoreNetworkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreNetworksCoreNetworkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coreNetworkId: Schema.String.check(
            Schema.isPattern(/^core-network-([0-9a-f]{8,17})$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCoreNetworkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreNetworksCoreNetworkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coreNetworkId: Schema.String.check(
            Schema.isPattern(/^core-network-([0-9a-f]{8,17})$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteCoreNetworkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCoreNetworksCoreNetworkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coreNetworkId: Schema.String.check(
            Schema.isPattern(/^core-network-([0-9a-f]{8,17})$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The description of the update.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateCoreNetworkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coreNetworkId: Schema.String.check(
            Schema.isPattern(/^core-network-([0-9a-f]{8,17})$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          policyVersionId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteCoreNetworkPolicyVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdExecute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coreNetworkId: Schema.String.check(
            Schema.isPattern(/^core-network-([0-9a-f]{8,17})$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          policyVersionId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExecuteCoreNetworkChangeSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coreNetworkId: Schema.String.check(
            Schema.isPattern(/^core-network-([0-9a-f]{8,17})$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          policyVersionId: Schema.Number.check(Schema.isInt()),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCoreNetworkChangeEventsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coreNetworkId: Schema.String.check(
            Schema.isPattern(/^core-network-([0-9a-f]{8,17})$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          policyVersionId: Schema.Number.check(Schema.isInt()),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCoreNetworkChangeSetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreNetworksCoreNetworkIdCoreNetworkPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coreNetworkId: Schema.String.check(
            Schema.isPattern(/^core-network-([0-9a-f]{8,17})$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          policyVersionId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          alias: Schema.optionalKey(Schema.Literals(['LIVE', 'LATEST'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCoreNetworkPolicyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreNetworksCoreNetworkIdCoreNetworkPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coreNetworkId: Schema.String.check(
            Schema.isPattern(/^core-network-([0-9a-f]{8,17})$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          PolicyDocument: Schema.String.check(
            Schema.isPattern(/[\s\S]*/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 10000000, {
              expected: 'a string of at most 10000000 characters',
            }),
          ).annotate({ description: 'The policy document.' }),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'a core network policy description.' }),
          ),
          LatestVersionId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ID of a core network policy. ',
            }),
          ),
          ClientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The client token associated with the request.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutCoreNetworkPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoreNetworksCoreNetworkIdCoreNetworkPolicyVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coreNetworkId: Schema.String.check(
            Schema.isPattern(/^core-network-([0-9a-f]{8,17})$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCoreNetworkPolicyVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coreNetworkId: Schema.String.check(
            Schema.isPattern(/^core-network-([0-9a-f]{8,17})$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          policyVersionId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RestoreCoreNetworkPolicyVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
