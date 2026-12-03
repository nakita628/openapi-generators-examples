import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphAppCatalogsSchema,
  MicrosoftGraphTeamsAppCollectionResponseSchema,
  MicrosoftGraphTeamsAppDefinitionCollectionResponseSchema,
  MicrosoftGraphTeamsAppDefinitionSchema,
  MicrosoftGraphTeamsAppSchema,
  MicrosoftGraphTeamworkBotSchema,
} from '../components'

const t = initTRPC.create()

export const appCatalogsRouter = t.router({
  getAppCatalogs: t.procedure
    .input(
      z.object({
        $select: z
          .array(z.enum(['id', 'teamsApps']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'teamsApps']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAppCatalogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppCatalogs: t.procedure
    .input(MicrosoftGraphAppCatalogsSchema)
    .output(MicrosoftGraphAppCatalogsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsApps: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'displayName',
              'displayName desc',
              'distributionMethod',
              'distributionMethod desc',
              'externalId',
              'externalId desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum(['id', 'displayName', 'distributionMethod', 'externalId', 'appDefinitions']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appDefinitions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsAppCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppCatalogsTeamsApps: t.procedure
    .input(MicrosoftGraphTeamsAppSchema)
    .output(MicrosoftGraphTeamsAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsTeamsAppId: t.procedure
    .input(
      z.object({
        'teamsApp-id': z.string(),
        $select: z
          .array(
            z.enum(['id', 'displayName', 'distributionMethod', 'externalId', 'appDefinitions']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'appDefinitions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppCatalogsTeamsAppsTeamsAppId: t.procedure
    .input(z.object({ 'teamsApp-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppCatalogsTeamsAppsTeamsAppId: t.procedure
    .input(z.object({ 'teamsApp-id': z.string(), body: MicrosoftGraphTeamsAppSchema }))
    .output(MicrosoftGraphTeamsAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsTeamsAppIdAppDefinitions: t.procedure
    .input(
      z.object({
        'teamsApp-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'createdBy',
              'createdBy desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'publishingState',
              'publishingState desc',
              'shortDescription',
              'shortDescription desc',
              'teamsAppId',
              'teamsAppId desc',
              'version',
              'version desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'description',
              'displayName',
              'lastModifiedDateTime',
              'publishingState',
              'shortDescription',
              'teamsAppId',
              'version',
              'bot',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'bot']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsAppDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppCatalogsTeamsAppsTeamsAppIdAppDefinitions: t.procedure
    .input(z.object({ 'teamsApp-id': z.string(), body: MicrosoftGraphTeamsAppDefinitionSchema }))
    .output(MicrosoftGraphTeamsAppDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsCount: t.procedure
    .input(
      z.object({
        'teamsApp-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId: t.procedure
    .input(
      z.object({
        'teamsApp-id': z.string(),
        'teamsAppDefinition-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'createdBy',
              'description',
              'displayName',
              'lastModifiedDateTime',
              'publishingState',
              'shortDescription',
              'teamsAppId',
              'version',
              'bot',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'bot']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamsAppDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId: t.procedure
    .input(z.object({ 'teamsApp-id': z.string(), 'teamsAppDefinition-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId: t.procedure
    .input(
      z.object({
        'teamsApp-id': z.string(),
        'teamsAppDefinition-id': z.string(),
        body: MicrosoftGraphTeamsAppDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphTeamsAppDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot: t.procedure
    .input(
      z.object({
        'teamsApp-id': z.string(),
        'teamsAppDefinition-id': z.string(),
        $select: z
          .array(z.literal('id'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphTeamworkBotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot: t.procedure
    .input(z.object({ 'teamsApp-id': z.string(), 'teamsAppDefinition-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot: t.procedure
    .input(
      z.object({
        'teamsApp-id': z.string(),
        'teamsAppDefinition-id': z.string(),
        body: MicrosoftGraphTeamworkBotSchema,
      }),
    )
    .output(MicrosoftGraphTeamworkBotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
