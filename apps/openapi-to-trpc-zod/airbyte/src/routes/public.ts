import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActorTypeEnumSchema,
  AirbyteApiConnectionScheduleSchema,
  ApplicationCreateSchema,
  ApplicationReadListSchema,
  ApplicationReadSchema,
  ApplicationTokenRequestWithGrantSchema,
  ConnectionCreateRequestSchema,
  ConnectionResponseSchema,
  ConnectionStatusEnumSchema,
  ConnectionsResponseSchema,
  ConnectorDefinitionsResponseSchema,
  ConnectorTypeSchema,
  DataplaneCreateRequestSchema,
  DataplaneCreateResponseBodySchema,
  DataplaneResponseSchema,
  DataplanesResponseSchema,
  DeclarativeManifestSchema,
  DeclarativeSourceDefinitionResponseSchema,
  DeclarativeSourceDefinitionsResponseSchema,
  DefinitionResponseSchema,
  DefinitionsResponseSchema,
  DestinationConfigurationSchema,
  DestinationCreateRequestSchema,
  DestinationResponseSchema,
  DestinationsResponseSchema,
  EmbeddedOrganizationsListSchema,
  EmbeddedScopedTokenRequestSchema,
  EmbeddedScopedTokenResponseSchema,
  EmbeddedWidgetRequestSchema,
  EmbeddedWidgetResponseSchema,
  GroupCreateRequestSchema,
  GroupMemberResponseSchema,
  GroupMembersResponseSchema,
  GroupPermissionResponseSchema,
  GroupPermissionsResponseSchema,
  GroupResponseSchema,
  GroupsResponseSchema,
  InitiateOauthRequestSchema,
  JobCreateRequestSchema,
  JobResponseSchema,
  JobStatusEnumSchema,
  JobTypeEnumSchema,
  JobsResponseSchema,
  NamespaceDefinitionEnumNoDefaultSchema,
  NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema,
  NotificationsConfigSchema,
  OAuthCredentialsConfigurationSchema,
  OrganizationsResponseSchema,
  PermissionCreateRequestSchema,
  PermissionResponseSchema,
  PermissionTypeSchema,
  PermissionsResponseSchema,
  PublicAccessTokenResponseSchema,
  RegionCreateRequestSchema,
  RegionResponseSchema,
  RegionsResponseSchema,
  ScopedResourceRequirementsSchema,
  SourceConfigurationSchema,
  SourceCreateRequestSchema,
  SourceResponseSchema,
  SourcesResponseSchema,
  StreamConfigurationsSchema,
  StreamPropertiesResponseSchema,
  TagCreateRequestSchema,
  TagIdSchema,
  TagResponseSchema,
  TagSchema,
  TagsResponseSchema,
  UsersResponseSchema,
  WorkspaceCreateRequestSchema,
  WorkspaceResponseSchema,
  WorkspacesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublic: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPublicV1Health: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPublicV1Applications: t.procedure.output(ApplicationReadListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPublicV1Applications: t.procedure
    .input(ApplicationCreateSchema)
    .output(ApplicationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1ApplicationsApplicationId: t.procedure
    .input(z.object({ applicationId: z.string() }))
    .output(ApplicationReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1ApplicationsApplicationId: t.procedure
    .input(z.object({ applicationId: z.string() }))
    .output(ApplicationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1ApplicationsToken: t.procedure
    .input(ApplicationTokenRequestWithGrantSchema)
    .output(PublicAccessTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Jobs: t.procedure
    .input(
      z.object({
        connectionId: z.uuid().exactOptional(),
        limit: z.int32().min(1).max(100).default(20).exactOptional(),
        offset: z.int32().min(0).default(0).exactOptional(),
        jobType: JobTypeEnumSchema.exactOptional(),
        workspaceIds: z.array(z.uuid()).exactOptional(),
        status: JobStatusEnumSchema.exactOptional(),
        createdAtStart: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtEnd: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtStart: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtEnd: z.iso.datetime({ offset: true }).exactOptional(),
        orderBy: z
          .string()
          .regex(/\w+|(ASC|DESC)/)
          .exactOptional(),
      }),
    )
    .output(JobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Jobs: t.procedure
    .input(JobCreateRequestSchema)
    .output(JobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1JobsJobId: t.procedure
    .input(
      z.object({
        jobId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(JobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1JobsJobId: t.procedure
    .input(
      z.object({
        jobId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(JobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Regions: t.procedure
    .input(z.object({ organizationId: z.uuid() }))
    .output(RegionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Regions: t.procedure
    .input(RegionCreateRequestSchema)
    .output(RegionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1RegionsRegionId: t.procedure
    .input(z.object({ regionId: z.uuid() }))
    .output(RegionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1RegionsRegionId: t.procedure
    .input(z.object({ regionId: z.uuid() }))
    .output(RegionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1RegionsRegionId: t.procedure
    .input(
      z.object({
        regionId: z.uuid(),
        name: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
      }),
    )
    .output(RegionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Dataplanes: t.procedure
    .input(z.object({ regionIds: z.array(z.uuid()).exactOptional() }))
    .output(DataplanesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Dataplanes: t.procedure
    .input(DataplaneCreateRequestSchema)
    .output(DataplaneCreateResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1DataplanesDataplaneId: t.procedure
    .input(z.object({ dataplaneId: z.uuid() }))
    .output(DataplaneResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1DataplanesDataplaneId: t.procedure
    .input(z.object({ dataplaneId: z.uuid() }))
    .output(DataplaneResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1DataplanesDataplaneId: t.procedure
    .input(
      z.object({
        dataplaneId: z.uuid(),
        name: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
      }),
    )
    .output(DataplaneResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1ConnectorDefinitions: t.procedure
    .input(z.object({ type: ConnectorTypeSchema, workspaceId: z.uuid().exactOptional() }))
    .output(ConnectorDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSources: t.procedure
    .input(z.object({ workspaceId: z.uuid() }))
    .output(DeclarativeSourceDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSources: t.procedure
    .input(
      z.object({ workspaceId: z.uuid(), name: z.string(), manifest: DeclarativeManifestSchema }),
    )
    .output(DeclarativeSourceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionId: t.procedure
    .input(z.object({ workspaceId: z.uuid(), definitionId: z.uuid() }))
    .output(DeclarativeSourceDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionId: t.procedure
    .input(
      z.object({
        workspaceId: z.uuid(),
        definitionId: z.uuid(),
        manifest: DeclarativeManifestSchema,
      }),
    )
    .output(DeclarativeSourceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionId: t.procedure
    .input(z.object({ workspaceId: z.uuid(), definitionId: z.uuid() }))
    .output(DeclarativeSourceDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1WorkspacesWorkspaceIdDefinitionsSources: t.procedure
    .input(z.object({ workspaceId: z.uuid() }))
    .output(DefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1WorkspacesWorkspaceIdDefinitionsSources: t.procedure
    .input(
      z.object({
        workspaceId: z.uuid(),
        name: z.string(),
        dockerRepository: z.string(),
        dockerImageTag: z.string(),
        documentationUrl: z.url().exactOptional(),
      }),
    )
    .output(DefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionId: t.procedure
    .input(z.object({ workspaceId: z.uuid(), definitionId: z.uuid() }))
    .output(DefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionId: t.procedure
    .input(
      z.object({
        workspaceId: z.uuid(),
        definitionId: z.uuid(),
        name: z.string(),
        dockerImageTag: z.string(),
      }),
    )
    .output(DefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionId: t.procedure
    .input(z.object({ workspaceId: z.uuid(), definitionId: z.uuid() }))
    .output(DefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1WorkspacesWorkspaceIdDefinitionsDestinations: t.procedure
    .input(z.object({ workspaceId: z.uuid() }))
    .output(DefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1WorkspacesWorkspaceIdDefinitionsDestinations: t.procedure
    .input(
      z.object({
        workspaceId: z.uuid(),
        name: z.string(),
        dockerRepository: z.string(),
        dockerImageTag: z.string(),
        documentationUrl: z.url().exactOptional(),
      }),
    )
    .output(DefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionId: t.procedure
    .input(z.object({ workspaceId: z.uuid(), definitionId: z.uuid() }))
    .output(DefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionId: t.procedure
    .input(
      z.object({
        workspaceId: z.uuid(),
        definitionId: z.uuid(),
        name: z.string(),
        dockerImageTag: z.string(),
      }),
    )
    .output(DefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionId: t.procedure
    .input(z.object({ workspaceId: z.uuid(), definitionId: z.uuid() }))
    .output(DefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Sources: t.procedure
    .input(
      z.object({
        workspaceIds: z.array(z.uuid()).exactOptional(),
        includeDeleted: z.boolean().default(false).exactOptional(),
        limit: z.int32().min(1).max(100).default(20).exactOptional(),
        offset: z.int32().min(0).default(0).exactOptional(),
      }),
    )
    .output(SourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Sources: t.procedure
    .input(SourceCreateRequestSchema)
    .output(SourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1SourcesSourceId: t.procedure
    .input(z.object({ sourceId: z.uuid(), includeSecretCoordinates: z.boolean().exactOptional() }))
    .output(SourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicV1SourcesSourceId: t.procedure
    .input(
      z.object({
        sourceId: z.uuid(),
        name: z.string(),
        configuration: SourceConfigurationSchema,
        resourceAllocation: ScopedResourceRequirementsSchema.exactOptional(),
      }),
    )
    .output(SourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1SourcesSourceId: t.procedure
    .input(z.object({ sourceId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1SourcesSourceId: t.procedure
    .input(
      z.object({
        sourceId: z.uuid(),
        name: z
          .string()
          .meta({ examples: ['My source'] })
          .exactOptional(),
        workspaceId: z.uuid().exactOptional(),
        configuration: SourceConfigurationSchema.exactOptional(),
        secretId: z
          .string()
          .meta({ description: 'Optional secretID obtained through the  OAuth redirect flow.' })
          .exactOptional(),
        resourceAllocation: ScopedResourceRequirementsSchema.exactOptional(),
      }),
    )
    .output(SourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Destinations: t.procedure
    .input(
      z.object({
        workspaceIds: z.array(z.uuid()).exactOptional(),
        includeDeleted: z.boolean().default(false).exactOptional(),
        limit: z.int32().min(1).max(100).default(20).exactOptional(),
        offset: z.int32().min(0).default(0).exactOptional(),
      }),
    )
    .output(DestinationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Destinations: t.procedure
    .input(DestinationCreateRequestSchema)
    .output(DestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1DestinationsDestinationId: t.procedure
    .input(
      z.object({ destinationId: z.uuid(), includeSecretCoordinates: z.boolean().exactOptional() }),
    )
    .output(DestinationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicV1DestinationsDestinationId: t.procedure
    .input(
      z.object({
        destinationId: z.uuid(),
        name: z.string(),
        configuration: DestinationConfigurationSchema,
        resourceAllocation: ScopedResourceRequirementsSchema.exactOptional(),
      }),
    )
    .output(DestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1DestinationsDestinationId: t.procedure
    .input(z.object({ destinationId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1DestinationsDestinationId: t.procedure
    .input(
      z.object({
        destinationId: z.uuid(),
        name: z.string().exactOptional(),
        configuration: DestinationConfigurationSchema.exactOptional(),
        resourceAllocation: ScopedResourceRequirementsSchema.exactOptional(),
      }),
    )
    .output(DestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1OauthCallback: t.procedure
    .input(z.object({ queryParams: z.record(z.string(), z.string()).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1SourcesInitiateOAuth: t.procedure.input(InitiateOauthRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPublicV1Connections: t.procedure
    .input(
      z.object({
        workspaceIds: z.array(z.uuid()).exactOptional(),
        tagIds: z.array(z.uuid()).exactOptional(),
        includeDeleted: z.boolean().default(false).exactOptional(),
        limit: z.int32().min(1).max(100).default(20).exactOptional(),
        offset: z.int32().min(0).default(0).exactOptional(),
      }),
    )
    .output(ConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Connections: t.procedure
    .input(ConnectionCreateRequestSchema)
    .output(ConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1ConnectionsConnectionId: t.procedure
    .input(z.object({ connectionId: z.uuid() }))
    .output(ConnectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1ConnectionsConnectionId: t.procedure
    .input(z.object({ connectionId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1ConnectionsConnectionId: t.procedure
    .input(
      z.object({
        connectionId: z.uuid(),
        name: z.string().meta({ description: 'Optional name of the connection' }).exactOptional(),
        configurations: StreamConfigurationsSchema.exactOptional(),
        schedule: AirbyteApiConnectionScheduleSchema.exactOptional(),
        dataResidency: z.string().meta({ deprecated: true }).exactOptional(),
        namespaceDefinition: NamespaceDefinitionEnumNoDefaultSchema.exactOptional(),
        namespaceFormat: z
          .string()
          .meta({
            description:
              "Used when namespaceDefinition is 'custom_format'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
            examples: ['${SOURCE_NAMESPACE}'],
          })
          .exactOptional(),
        prefix: z
          .string()
          .meta({
            description:
              'Prefix that will be prepended to the name of each stream when it is written to the destination (ex. “airbyte_” causes “projects” => “airbyte_projects”).',
          })
          .exactOptional(),
        nonBreakingSchemaUpdatesBehavior:
          NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema.exactOptional(),
        notifySchemaChanges: z
          .boolean()
          .meta({
            description:
              "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`.",
          })
          .exactOptional(),
        status: ConnectionStatusEnumSchema.exactOptional(),
        tags: z.array(TagSchema).exactOptional(),
      }),
    )
    .output(ConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Streams: t.procedure
    .input(
      z.object({
        sourceId: z.uuid(),
        destinationId: z.uuid().exactOptional(),
        ignoreCache: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(StreamPropertiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Workspaces: t.procedure
    .input(
      z.object({
        workspaceIds: z.array(z.uuid()).exactOptional(),
        includeDeleted: z.boolean().default(false).exactOptional(),
        limit: z.int32().min(1).max(100).default(20).exactOptional(),
        offset: z.int32().min(0).default(0).exactOptional(),
      }),
    )
    .output(WorkspacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Workspaces: t.procedure
    .input(WorkspaceCreateRequestSchema)
    .output(WorkspaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1WorkspacesWorkspaceId: t.procedure
    .input(z.object({ workspaceId: z.uuid() }))
    .output(WorkspaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1WorkspacesWorkspaceId: t.procedure
    .input(z.object({ workspaceId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1WorkspacesWorkspaceId: t.procedure
    .input(
      z.object({
        workspaceId: z.uuid(),
        name: z.string().meta({ description: 'Name of the workspace' }).exactOptional(),
        notifications: NotificationsConfigSchema.exactOptional(),
        regionId: z.uuid().exactOptional(),
      }),
    )
    .output(WorkspaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicV1WorkspacesWorkspaceIdOauthCredentials: t.procedure
    .input(
      z.object({
        workspaceId: z.uuid(),
        actorType: ActorTypeEnumSchema,
        name: z.string().meta({ description: 'The name of the source i.e. google-ads' }),
        configuration: OAuthCredentialsConfigurationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1WorkspacesWorkspaceIdOauthCredentialsActorTypeName: t.procedure
    .input(z.object({ workspaceId: z.uuid(), actorType: ActorTypeEnumSchema, name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1PermissionsPermissionId: t.procedure
    .input(z.object({ permissionId: z.uuid() }))
    .output(PermissionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1PermissionsPermissionId: t.procedure
    .input(z.object({ permissionId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicV1PermissionsPermissionId: t.procedure
    .input(z.object({ permissionId: z.uuid(), permissionType: PermissionTypeSchema }))
    .output(PermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Permissions: t.procedure
    .input(z.object({ userId: z.uuid().exactOptional(), organizationId: z.uuid().exactOptional() }))
    .output(PermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Permissions: t.procedure
    .input(PermissionCreateRequestSchema)
    .output(PermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Organizations: t.procedure.output(OrganizationsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putPublicV1OrganizationsOrganizationIdOauthCredentials: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        actorType: ActorTypeEnumSchema,
        name: z.string().meta({ description: 'The name of the source i.e. google-ads' }),
        configuration: OAuthCredentialsConfigurationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1OrganizationsOrganizationIdOauthCredentialsActorTypeName: t.procedure
    .input(z.object({ organizationId: z.uuid(), actorType: ActorTypeEnumSchema, name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Users: t.procedure
    .input(
      z.object({
        organizationId: z.uuid(),
        ids: z.array(z.uuid()).exactOptional(),
        emails: z.array(z.email()).exactOptional(),
      }),
    )
    .output(UsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Groups: t.procedure
    .input(
      z.object({
        organizationId: z.uuid().exactOptional(),
        limit: z.int32().min(1).max(100).default(20).exactOptional(),
        offset: z.int32().min(0).default(0).exactOptional(),
      }),
    )
    .output(GroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Groups: t.procedure
    .input(GroupCreateRequestSchema)
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1GroupsGroupId: t.procedure
    .input(z.object({ groupId: z.uuid() }))
    .output(GroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1GroupsGroupId: t.procedure.input(z.object({ groupId: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPublicV1GroupsGroupId: t.procedure
    .input(
      z.object({
        groupId: z.uuid(),
        name: z.string().meta({ description: 'The updated name of the group' }).exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'The updated description of the group' })
          .exactOptional(),
      }),
    )
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1GroupsGroupIdMembers: t.procedure
    .input(
      z.object({
        groupId: z.uuid(),
        limit: z.int32().min(1).max(100).default(20).exactOptional(),
        offset: z.int32().min(0).default(0).exactOptional(),
      }),
    )
    .output(GroupMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1GroupsGroupIdMembers: t.procedure
    .input(
      z.object({
        groupId: z.uuid(),
        userId: z.uuid().meta({ description: 'The ID of the user to add to the group' }),
      }),
    )
    .output(GroupMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1GroupsGroupIdMembersUserId: t.procedure
    .input(z.object({ groupId: z.uuid(), userId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1GroupsGroupIdPermissions: t.procedure
    .input(z.object({ groupId: z.uuid() }))
    .output(GroupPermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1GroupsGroupIdPermissions: t.procedure
    .input(
      z.object({
        groupId: z.uuid(),
        permissionType: PermissionTypeSchema,
        workspaceId: z
          .uuid()
          .nullable()
          .meta({ description: 'Required for workspace-scoped permissions' })
          .exactOptional(),
        organizationId: z
          .uuid()
          .nullable()
          .meta({ description: 'Required for organization-scoped permissions' })
          .exactOptional(),
      }),
    )
    .output(GroupPermissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1GroupsGroupIdPermissionsPermissionId: t.procedure
    .input(z.object({ groupId: z.uuid(), permissionId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1Tags: t.procedure
    .input(z.object({ workspaceIds: z.array(z.uuid()).exactOptional() }))
    .output(TagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1Tags: t.procedure
    .input(TagCreateRequestSchema)
    .output(TagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1TagsTagId: t.procedure
    .input(z.object({ tagId: TagIdSchema }))
    .output(TagResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicV1TagsTagId: t.procedure.input(z.object({ tagId: TagIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPublicV1TagsTagId: t.procedure
    .input(z.object({ tagId: TagIdSchema, name: z.string(), color: z.string() }))
    .output(TagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1EmbeddedWidgetToken: t.procedure
    .input(EmbeddedWidgetRequestSchema)
    .output(EmbeddedWidgetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicV1EmbeddedScopedToken: t.procedure
    .input(EmbeddedScopedTokenRequestSchema)
    .output(EmbeddedScopedTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicV1EmbeddedOrganizations: t.procedure
    .output(EmbeddedOrganizationsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
