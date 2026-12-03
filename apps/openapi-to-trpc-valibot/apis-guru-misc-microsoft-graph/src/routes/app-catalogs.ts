import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.picklist(['id', 'teamsApps'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'teamsApps'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'distributionMethod',
                'distributionMethod desc',
                'externalId',
                'externalId desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'displayName',
                'distributionMethod',
                'externalId',
                'appDefinitions',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.picklist(['*', 'appDefinitions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsTeamsAppId: t.procedure
    .input(
      v.object({
        'teamsApp-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'displayName',
                'distributionMethod',
                'externalId',
                'appDefinitions',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'appDefinitions'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppCatalogsTeamsAppsTeamsAppId: t.procedure
    .input(v.object({ 'teamsApp-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppCatalogsTeamsAppsTeamsAppId: t.procedure
    .input(v.object({ 'teamsApp-id': v.string(), body: MicrosoftGraphTeamsAppSchema }))
    .output(MicrosoftGraphTeamsAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsTeamsAppIdAppDefinitions: t.procedure
    .input(
      v.object({
        'teamsApp-id': v.string(),
        $top: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $skip: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(v.boolean()),
        $orderby: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'bot'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsAppDefinitionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppCatalogsTeamsAppsTeamsAppIdAppDefinitions: t.procedure
    .input(v.object({ 'teamsApp-id': v.string(), body: MicrosoftGraphTeamsAppDefinitionSchema }))
    .output(MicrosoftGraphTeamsAppDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsCount: t.procedure
    .input(
      v.object({
        'teamsApp-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId: t.procedure
    .input(
      v.object({
        'teamsApp-id': v.string(),
        'teamsAppDefinition-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.picklist(['*', 'bot'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamsAppDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId: t.procedure
    .input(v.object({ 'teamsApp-id': v.string(), 'teamsAppDefinition-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId: t.procedure
    .input(
      v.object({
        'teamsApp-id': v.string(),
        'teamsAppDefinition-id': v.string(),
        body: MicrosoftGraphTeamsAppDefinitionSchema,
      }),
    )
    .output(MicrosoftGraphTeamsAppDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot: t.procedure
    .input(
      v.object({
        'teamsApp-id': v.string(),
        'teamsAppDefinition-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.literal('id')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphTeamworkBotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot: t.procedure
    .input(v.object({ 'teamsApp-id': v.string(), 'teamsAppDefinition-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot: t.procedure
    .input(
      v.object({
        'teamsApp-id': v.string(),
        'teamsAppDefinition-id': v.string(),
        body: MicrosoftGraphTeamworkBotSchema,
      }),
    )
    .output(MicrosoftGraphTeamworkBotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
