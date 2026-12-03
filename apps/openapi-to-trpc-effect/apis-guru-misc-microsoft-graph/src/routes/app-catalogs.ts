import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(
            Schema.Array(Schema.Literals(['id', 'teamsApps'])).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'teamsApps'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppCatalogsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppCatalogs: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphAppCatalogsSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphAppCatalogsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'id desc',
                'displayName',
                'displayName desc',
                'distributionMethod',
                'distributionMethod desc',
                'externalId',
                'externalId desc',
              ]),
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'displayName',
                'distributionMethod',
                'externalId',
                'appDefinitions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appDefinitions'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAppCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppCatalogsTeamsApps: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAppSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAppSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsTeamsAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'teamsApp-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'id',
                'displayName',
                'distributionMethod',
                'externalId',
                'appDefinitions',
              ]),
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'appDefinitions'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppCatalogsTeamsAppsTeamsAppId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'teamsApp-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppCatalogsTeamsAppsTeamsAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'teamsApp-id': Schema.String, body: MicrosoftGraphTeamsAppSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAppSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsTeamsAppIdAppDefinitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'teamsApp-id': Schema.String,
          $top: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
          $count: Schema.optionalKey(Schema.Boolean),
          $orderby: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'bot'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAppDefinitionCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppCatalogsTeamsAppsTeamsAppIdAppDefinitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'teamsApp-id': Schema.String,
          body: MicrosoftGraphTeamsAppDefinitionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAppDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'teamsApp-id': Schema.String,
          $search: Schema.optionalKey(Schema.String),
          $filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'teamsApp-id': Schema.String,
          'teamsAppDefinition-id': Schema.String,
          $select: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
            ).check(Schema.isUnique()),
          ),
          $expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['*', 'bot'])).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAppDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'teamsApp-id': Schema.String, 'teamsAppDefinition-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'teamsApp-id': Schema.String,
          'teamsAppDefinition-id': Schema.String,
          body: MicrosoftGraphTeamsAppDefinitionSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamsAppDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'teamsApp-id': Schema.String,
          'teamsAppDefinition-id': Schema.String,
          $select: Schema.optionalKey(Schema.Array(Schema.Literal('id')).check(Schema.isUnique())),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamworkBotSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'teamsApp-id': Schema.String, 'teamsAppDefinition-id': Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'teamsApp-id': Schema.String,
          'teamsAppDefinition-id': Schema.String,
          body: MicrosoftGraphTeamworkBotSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphTeamworkBotSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
