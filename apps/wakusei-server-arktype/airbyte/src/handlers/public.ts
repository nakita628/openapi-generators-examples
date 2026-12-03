import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getPublic = os
  .route({
    method: 'GET',
    path: '/public',
    tags: ['public_root', 'public'],
    summary: 'Root path, currently returns a redirect to the documentation',
    successDescription: 'Redirects to documentation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1Health = os
  .route({
    method: 'GET',
    path: '/public/v1/health',
    tags: ['public_health', 'public'],
    summary: 'Health Check',
    successDescription: 'Successful operation',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1Applications = os
  .route({
    method: 'GET',
    path: '/public/v1/applications',
    tags: ['public_applications', 'public', 'Applications'],
    summary: 'List Applications',
    successDescription: 'List all Applications a User has permission to view.',
  })
  .output(ApplicationReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicV1Applications = os
  .route({
    method: 'POST',
    path: '/public/v1/applications',
    tags: ['public_applications', 'public', 'Applications'],
    summary: 'Create an Application',
    successDescription: 'Creates a new Application.',
  })
  .input(ApplicationCreateSchema)
  .output(ApplicationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1ApplicationsApplicationId = os
  .route({
    method: 'GET',
    path: '/public/v1/applications/{applicationId}',
    tags: ['public_applications', 'public', 'Applications'],
    summary: 'Get an Application detail',
    successDescription: 'Get an Application by the id in the path.',
  })
  .input(type({ applicationId: type('string') }))
  .output(ApplicationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePublicV1ApplicationsApplicationId = os
  .route({
    method: 'DELETE',
    path: '/public/v1/applications/{applicationId}',
    tags: ['public_applications', 'public', 'Applications'],
    summary: 'Deletes an Application',
    successDescription: 'Delete an Application.',
  })
  .input(type({ applicationId: type('string') }))
  .output(ApplicationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicV1ApplicationsToken = os
  .route({
    method: 'POST',
    path: '/public/v1/applications/token',
    tags: ['public_applications', 'public', 'Applications'],
    summary: 'Get an Access Token',
    successDescription: 'Creates an Access Token.',
  })
  .input(ApplicationTokenRequestWithGrantSchema)
  .output(PublicAccessTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1Jobs = os
  .route({
    method: 'GET',
    path: '/public/v1/jobs',
    tags: ['public_jobs', 'public', 'Jobs'],
    summary: 'List Jobs by sync type',
    successDescription: 'List all the Jobs by connectionId.',
  })
  .input(
    type({
      'connectionId?': type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'jobType?': JobTypeEnumSchema,
      'workspaceIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'status?': JobStatusEnumSchema,
      'createdAtStart?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtEnd?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtStart?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtEnd?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'orderBy?': type('string').and(/\w+|(ASC|DESC)/),
    }),
  )
  .output(JobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicV1Jobs = os
  .route({
    method: 'POST',
    path: '/public/v1/jobs',
    tags: ['public_jobs', 'public', 'Jobs'],
    summary: 'Trigger a sync or reset job of a connection',
    successDescription:
      'Kicks off a new Job based on the JobType. The connectionId is the resource that Job will be run for.',
  })
  .input(JobCreateRequestSchema)
  .output(JobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1JobsJobId = os
  .route({
    method: 'GET',
    path: '/public/v1/jobs/{jobId}',
    tags: ['public_jobs', 'public', 'Jobs'],
    summary: 'Get Job status and details',
    successDescription: 'Get a Job by the id in the path.',
  })
  .input(
    type({
      jobId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(JobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePublicV1JobsJobId = os
  .route({
    method: 'DELETE',
    path: '/public/v1/jobs/{jobId}',
    tags: ['public_jobs', 'public', 'Jobs'],
    summary: 'Cancel a running Job',
    successDescription: 'Cancel a Job.',
  })
  .input(
    type({
      jobId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(JobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1Regions = os
  .route({
    method: 'GET',
    path: '/public/v1/regions',
    tags: ['public_regions', 'public', 'Regions'],
    summary: 'List regions',
    successDescription: 'List all regions for the organization',
  })
  .input(type({ organizationId: type('string.uuid') }))
  .output(RegionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicV1Regions = os
  .route({
    method: 'POST',
    path: '/public/v1/regions',
    tags: ['public_regions', 'public', 'Regions'],
    summary: 'Create a region',
    successDescription: 'Successfully created region',
  })
  .input(RegionCreateRequestSchema)
  .output(RegionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1RegionsRegionId = os
  .route({
    method: 'GET',
    path: '/public/v1/regions/{regionId}',
    tags: ['public_regions', 'public', 'Regions'],
    summary: 'Get a region',
    successDescription: 'Get a region by the id in the path',
  })
  .input(type({ regionId: type('string.uuid') }))
  .output(RegionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePublicV1RegionsRegionId = os
  .route({
    method: 'DELETE',
    path: '/public/v1/regions/{regionId}',
    tags: ['public_regions', 'public', 'Regions'],
    summary: 'Delete a region',
    successDescription: 'Successfully deleted region',
  })
  .input(type({ regionId: type('string.uuid') }))
  .output(RegionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPublicV1RegionsRegionId = os
  .route({
    method: 'PATCH',
    path: '/public/v1/regions/{regionId}',
    tags: ['public_regions', 'public', 'Regions'],
    summary: 'Update a region',
    successDescription: 'Successfully updated region',
  })
  .input(
    type({ regionId: type('string.uuid'), 'name?': type('string'), 'enabled?': type('boolean') }),
  )
  .output(RegionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1Dataplanes = os
  .route({
    method: 'GET',
    path: '/public/v1/dataplanes',
    tags: ['public_dataplanes', 'public', 'Dataplanes'],
    summary: 'List dataplanes',
    successDescription: 'List dataplanes accessible to the current user',
  })
  .input(
    type({
      'regionIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
    }),
  )
  .output(DataplanesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicV1Dataplanes = os
  .route({
    method: 'POST',
    path: '/public/v1/dataplanes',
    tags: ['public_dataplanes', 'public', 'Dataplanes'],
    summary: 'Create a dataplane',
    successDescription: 'Successfully created dataplane',
  })
  .input(DataplaneCreateRequestSchema)
  .output(DataplaneCreateResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1DataplanesDataplaneId = os
  .route({
    method: 'GET',
    path: '/public/v1/dataplanes/{dataplaneId}',
    tags: ['public_dataplanes', 'public', 'Dataplanes'],
    summary: 'Get a dataplane',
    successDescription: 'Get a dataplane by the id in the path',
  })
  .input(type({ dataplaneId: type('string.uuid') }))
  .output(DataplaneResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePublicV1DataplanesDataplaneId = os
  .route({
    method: 'DELETE',
    path: '/public/v1/dataplanes/{dataplaneId}',
    tags: ['public_dataplanes', 'public', 'Dataplanes'],
    summary: 'Delete a dataplane',
    successDescription: 'Successfully deleted dataplane',
  })
  .input(type({ dataplaneId: type('string.uuid') }))
  .output(DataplaneResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPublicV1DataplanesDataplaneId = os
  .route({
    method: 'PATCH',
    path: '/public/v1/dataplanes/{dataplaneId}',
    tags: ['public_dataplanes', 'public', 'Dataplanes'],
    summary: 'Update a dataplane',
    successDescription: 'Successfully updated dataplane',
  })
  .input(
    type({
      dataplaneId: type('string.uuid'),
      'name?': type('string'),
      'enabled?': type('boolean'),
    }),
  )
  .output(DataplaneResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1ConnectorDefinitions = os
  .route({
    method: 'GET',
    path: '/public/v1/connector_definitions',
    tags: ['public_connector_definitions', 'public', 'ConnectorDefinitions'],
    summary: 'List connector definitions',
    successDescription: 'Successful operation',
  })
  .input(type({ type: ConnectorTypeSchema, 'workspaceId?': type('string.uuid') }))
  .output(ConnectorDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSources = os
  .route({
    method: 'GET',
    path: '/public/v1/workspaces/{workspaceId}/definitions/declarative_sources',
    tags: ['public_declarative_source_definitions', 'public', 'DeclarativeSourceDefinitions'],
    summary: 'List declarative source definitions.',
    successDescription: 'Successful operation',
  })
  .input(type({ workspaceId: type('string.uuid') }))
  .output(DeclarativeSourceDefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSources = os
  .route({
    method: 'POST',
    path: '/public/v1/workspaces/{workspaceId}/definitions/declarative_sources',
    tags: ['public_declarative_source_definitions', 'public', 'DeclarativeSourceDefinitions'],
    summary: 'Create a declarative source definition.',
    successDescription: 'Success',
  })
  .input(
    type({
      workspaceId: type('string.uuid'),
      name: type('string'),
      manifest: DeclarativeManifestSchema,
    }),
  )
  .output(DeclarativeSourceDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionId = os
  .route({
    method: 'GET',
    path: '/public/v1/workspaces/{workspaceId}/definitions/declarative_sources/{definitionId}',
    tags: ['public_declarative_source_definitions', 'public', 'DeclarativeSourceDefinitions'],
    summary: 'Get declarative source definition details.',
    successDescription: 'Success',
  })
  .input(type({ workspaceId: type('string.uuid'), definitionId: type('string.uuid') }))
  .output(DeclarativeSourceDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionId = os
  .route({
    method: 'PUT',
    path: '/public/v1/workspaces/{workspaceId}/definitions/declarative_sources/{definitionId}',
    tags: ['public_declarative_source_definitions', 'public', 'DeclarativeSourceDefinitions'],
    summary: 'Update declarative source definition details.',
    successDescription: 'Success',
  })
  .input(
    type({
      workspaceId: type('string.uuid'),
      definitionId: type('string.uuid'),
      manifest: DeclarativeManifestSchema,
    }),
  )
  .output(DeclarativeSourceDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionId = os
  .route({
    method: 'DELETE',
    path: '/public/v1/workspaces/{workspaceId}/definitions/declarative_sources/{definitionId}',
    tags: ['public_declarative_source_definitions', 'public', 'DeclarativeSourceDefinitions'],
    summary: 'Delete a declarative source definition.',
    successDescription: 'Success',
  })
  .input(type({ workspaceId: type('string.uuid'), definitionId: type('string.uuid') }))
  .output(DeclarativeSourceDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1WorkspacesWorkspaceIdDefinitionsSources = os
  .route({
    method: 'GET',
    path: '/public/v1/workspaces/{workspaceId}/definitions/sources',
    tags: ['public_source_definitions', 'public', 'SourceDefinitions'],
    summary: 'List source definitions.',
    successDescription: 'Successful operation',
  })
  .input(type({ workspaceId: type('string.uuid') }))
  .output(DefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicV1WorkspacesWorkspaceIdDefinitionsSources = os
  .route({
    method: 'POST',
    path: '/public/v1/workspaces/{workspaceId}/definitions/sources',
    tags: ['public_source_definitions', 'public', 'SourceDefinitions'],
    summary: 'Create a source definition.',
    successDescription: 'Success',
  })
  .input(
    type({
      workspaceId: type('string.uuid'),
      name: type('string'),
      dockerRepository: type('string'),
      dockerImageTag: type('string'),
      'documentationUrl?': type('string.url'),
    }),
  )
  .output(DefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionId = os
  .route({
    method: 'GET',
    path: '/public/v1/workspaces/{workspaceId}/definitions/sources/{definitionId}',
    tags: ['public_source_definitions', 'public', 'SourceDefinitions'],
    summary: 'Get source definition details.',
    successDescription: 'Success',
  })
  .input(type({ workspaceId: type('string.uuid'), definitionId: type('string.uuid') }))
  .output(DefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionId = os
  .route({
    method: 'PUT',
    path: '/public/v1/workspaces/{workspaceId}/definitions/sources/{definitionId}',
    tags: ['public_source_definitions', 'public', 'SourceDefinitions'],
    summary: 'Update source definition details.',
    successDescription: 'Success',
  })
  .input(
    type({
      workspaceId: type('string.uuid'),
      definitionId: type('string.uuid'),
      name: type('string'),
      dockerImageTag: type('string'),
    }),
  )
  .output(DefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionId = os
  .route({
    method: 'DELETE',
    path: '/public/v1/workspaces/{workspaceId}/definitions/sources/{definitionId}',
    tags: ['public_source_definitions', 'public', 'SourceDefinitions'],
    summary: 'Delete a source definition.',
    successDescription: 'Success',
  })
  .input(type({ workspaceId: type('string.uuid'), definitionId: type('string.uuid') }))
  .output(DefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1WorkspacesWorkspaceIdDefinitionsDestinations = os
  .route({
    method: 'GET',
    path: '/public/v1/workspaces/{workspaceId}/definitions/destinations',
    tags: ['public_destination_definitions', 'public', 'DestinationDefinitions'],
    summary: 'List destination definitions.',
    successDescription: 'Successful operation',
  })
  .input(type({ workspaceId: type('string.uuid') }))
  .output(DefinitionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicV1WorkspacesWorkspaceIdDefinitionsDestinations = os
  .route({
    method: 'POST',
    path: '/public/v1/workspaces/{workspaceId}/definitions/destinations',
    tags: ['public_destination_definitions', 'public', 'DestinationDefinitions'],
    summary: 'Create a destination definition.',
    successDescription: 'Success',
  })
  .input(
    type({
      workspaceId: type('string.uuid'),
      name: type('string'),
      dockerRepository: type('string'),
      dockerImageTag: type('string'),
      'documentationUrl?': type('string.url'),
    }),
  )
  .output(DefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionId = os
  .route({
    method: 'GET',
    path: '/public/v1/workspaces/{workspaceId}/definitions/destinations/{definitionId}',
    tags: ['public_destination_definitions', 'public', 'DestinationDefinitions'],
    summary: 'Get destination definition details.',
    successDescription: 'Success',
  })
  .input(type({ workspaceId: type('string.uuid'), definitionId: type('string.uuid') }))
  .output(DefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionId = os
  .route({
    method: 'PUT',
    path: '/public/v1/workspaces/{workspaceId}/definitions/destinations/{definitionId}',
    tags: ['public_destination_definitions', 'public', 'DestinationDefinitions'],
    summary: 'Update destination definition details.',
    successDescription: 'Success',
  })
  .input(
    type({
      workspaceId: type('string.uuid'),
      definitionId: type('string.uuid'),
      name: type('string'),
      dockerImageTag: type('string'),
    }),
  )
  .output(DefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionId = os
  .route({
    method: 'DELETE',
    path: '/public/v1/workspaces/{workspaceId}/definitions/destinations/{definitionId}',
    tags: ['public_destination_definitions', 'public', 'DestinationDefinitions'],
    summary: 'Delete a destination definition.',
    successDescription: 'Success',
  })
  .input(type({ workspaceId: type('string.uuid'), definitionId: type('string.uuid') }))
  .output(DefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1Sources = os
  .route({
    method: 'GET',
    path: '/public/v1/sources',
    tags: ['public_sources', 'public', 'Sources'],
    summary: 'List sources',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      'workspaceIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    }),
  )
  .output(SourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicV1Sources = os
  .route({
    method: 'POST',
    path: '/public/v1/sources',
    tags: ['public_sources', 'public', 'Sources'],
    summary: 'Create a source',
    description:
      'Creates a source given a name, workspace id, and a json blob containing the configuration for the source.',
    successDescription: 'Successful operation',
  })
  .input(SourceCreateRequestSchema)
  .output(SourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1SourcesSourceId = os
  .route({
    method: 'GET',
    path: '/public/v1/sources/{sourceId}',
    tags: ['public_sources', 'public', 'Sources'],
    summary: 'Get Source details',
    successDescription: 'Get a Source by the id in the path.',
  })
  .input(
    type({
      sourceId: type('string.uuid'),
      'includeSecretCoordinates?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(SourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPublicV1SourcesSourceId = os
  .route({
    method: 'PUT',
    path: '/public/v1/sources/{sourceId}',
    tags: ['public_sources', 'public', 'Sources'],
    summary: 'Update a Source and fully overwrite it',
    successDescription: 'Update a source and fully overwrite it',
  })
  .input(
    type({
      sourceId: type('string.uuid'),
      name: type('string'),
      configuration: SourceConfigurationSchema,
      'resourceAllocation?': ScopedResourceRequirementsSchema,
    }),
  )
  .output(SourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePublicV1SourcesSourceId = os
  .route({
    method: 'DELETE',
    path: '/public/v1/sources/{sourceId}',
    tags: ['public_sources', 'public', 'Sources'],
    summary: 'Delete a Source',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully',
  })
  .input(type({ sourceId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPublicV1SourcesSourceId = os
  .route({
    method: 'PATCH',
    path: '/public/v1/sources/{sourceId}',
    tags: ['public_sources', 'public', 'Sources'],
    summary: 'Update a Source',
    successDescription: 'Update a Source',
  })
  .input(
    type({
      sourceId: type('string.uuid'),
      'name?': type('string'),
      'workspaceId?': type('string.uuid'),
      'configuration?': SourceConfigurationSchema,
      'secretId?': type('string').describe(
        'Optional secretID obtained through the  OAuth redirect flow.',
      ),
      'resourceAllocation?': ScopedResourceRequirementsSchema,
    }),
  )
  .output(SourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1Destinations = os
  .route({
    method: 'GET',
    path: '/public/v1/destinations',
    tags: ['public_destinations', 'public', 'Destinations'],
    summary: 'List destinations',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      'workspaceIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    }),
  )
  .output(DestinationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicV1Destinations = os
  .route({
    method: 'POST',
    path: '/public/v1/destinations',
    tags: ['public_destinations', 'public', 'Destinations'],
    summary: 'Create a destination',
    description:
      'Creates a destination given a name, workspace id, and a json blob containing the configuration for the source.',
    successDescription: 'Successful operation',
  })
  .input(DestinationCreateRequestSchema)
  .output(DestinationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1DestinationsDestinationId = os
  .route({
    method: 'GET',
    path: '/public/v1/destinations/{destinationId}',
    tags: ['public_destinations', 'public', 'Destinations'],
    summary: 'Get Destination details',
    successDescription: 'Get a Destination by the id in the path.',
  })
  .input(
    type({
      destinationId: type('string.uuid'),
      'includeSecretCoordinates?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(DestinationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPublicV1DestinationsDestinationId = os
  .route({
    method: 'PUT',
    path: '/public/v1/destinations/{destinationId}',
    tags: ['public_destinations', 'public', 'Destinations'],
    summary: 'Update a Destination and fully overwrite it',
    successDescription: 'Update a Destination and fully overwrite it',
  })
  .input(
    type({
      destinationId: type('string.uuid'),
      name: type('string'),
      configuration: DestinationConfigurationSchema,
      'resourceAllocation?': ScopedResourceRequirementsSchema,
    }),
  )
  .output(DestinationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePublicV1DestinationsDestinationId = os
  .route({
    method: 'DELETE',
    path: '/public/v1/destinations/{destinationId}',
    tags: ['public_destinations', 'public', 'Destinations'],
    summary: 'Delete a Destination',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully',
  })
  .input(type({ destinationId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPublicV1DestinationsDestinationId = os
  .route({
    method: 'PATCH',
    path: '/public/v1/destinations/{destinationId}',
    tags: ['public_destinations', 'public', 'Destinations'],
    summary: 'Update a Destination',
    successDescription: 'Update a Destination',
  })
  .input(
    type({
      destinationId: type('string.uuid'),
      'name?': type('string'),
      'configuration?': DestinationConfigurationSchema,
      'resourceAllocation?': ScopedResourceRequirementsSchema,
    }),
  )
  .output(DestinationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1OauthCallback = os
  .route({
    method: 'GET',
    path: '/public/v1/oauth/callback',
    tags: ['public_oauth', 'public', 'OAuth'],
    summary: 'Receive OAuth callbacks',
    description: 'Redirected to by identity providers after authentication.',
  })
  .input(type({ 'queryParams?': type({ '[string]': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicV1SourcesInitiateOAuth = os
  .route({
    method: 'POST',
    path: '/public/v1/sources/initiateOAuth',
    tags: ['public_sources', 'public', 'Sources'],
    summary: 'Initiate OAuth for a source',
    description:
      'Given a source ID, workspace ID, and redirect URL, initiates OAuth for the source.\n\nThis returns a fully formed URL for performing user authentication against the relevant source identity provider (IdP). Once authentication has been completed, the IdP will redirect to an Airbyte endpoint which will save the access and refresh tokens off as a secret and return the secret ID to the redirect URL specified in the `secret_id` query string parameter.\n\nThat secret ID can be used to create a source with credentials in place of actual tokens. By default (`clientType=api` or omitted), callback behavior is unchanged. If `clientType=webapp`, callback redirects with provider callback query params and does not create a secret during callback.',
    successDescription:
      "Response from the initiate OAuth call should be an object with a single property which will be the `redirect_url`. If a user is redirected to this URL, they'll be prompted by the identity provider to authenticate.",
  })
  .input(InitiateOauthRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1Connections = os
  .route({
    method: 'GET',
    path: '/public/v1/connections',
    tags: ['public_connections', 'public', 'Connections'],
    summary: 'List connections',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      'workspaceIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'tagIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    }),
  )
  .output(ConnectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicV1Connections = os
  .route({
    method: 'POST',
    path: '/public/v1/connections',
    tags: ['public_connections', 'public', 'Connections'],
    summary: 'Create a connection',
    successDescription: 'Successful operation',
  })
  .input(ConnectionCreateRequestSchema)
  .output(ConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1ConnectionsConnectionId = os
  .route({
    method: 'GET',
    path: '/public/v1/connections/{connectionId}',
    tags: ['public_connections', 'public', 'Connections'],
    summary: 'Get Connection details',
    successDescription: 'Get a Connection by the id in the path.',
  })
  .input(type({ connectionId: type('string.uuid') }))
  .output(ConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePublicV1ConnectionsConnectionId = os
  .route({
    method: 'DELETE',
    path: '/public/v1/connections/{connectionId}',
    tags: ['public_connections', 'public', 'Connections'],
    summary: 'Delete a Connection',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully',
  })
  .input(type({ connectionId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPublicV1ConnectionsConnectionId = os
  .route({
    method: 'PATCH',
    path: '/public/v1/connections/{connectionId}',
    tags: ['public_connections', 'public', 'Connections'],
    summary: 'Update Connection details',
    successDescription: 'Update a Connection by the id in the path.',
  })
  .input(
    type({
      connectionId: type('string.uuid'),
      'name?': type('string').describe('Optional name of the connection'),
      'configurations?': StreamConfigurationsSchema,
      'schedule?': AirbyteApiConnectionScheduleSchema,
      'dataResidency?': type('string'),
      'namespaceDefinition?': NamespaceDefinitionEnumNoDefaultSchema,
      'namespaceFormat?': type('string').describe(
        "Used when namespaceDefinition is 'custom_format'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      ),
      'prefix?': type('string').describe(
        'Prefix that will be prepended to the name of each stream when it is written to the destination (ex. “airbyte_” causes “projects” => “airbyte_projects”).',
      ),
      'nonBreakingSchemaUpdatesBehavior?': NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema,
      'notifySchemaChanges?': type('boolean').describe(
        "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`.",
      ),
      'status?': ConnectionStatusEnumSchema,
      'tags?': type(TagSchema).array(),
    }),
  )
  .output(ConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1Streams = os
  .route({
    method: 'GET',
    path: '/public/v1/streams',
    tags: ['public_streams', 'public', 'Streams'],
    summary: 'Get stream properties',
    successDescription: 'Get the available streams properties for a source/destination pair.',
  })
  .input(
    type({
      sourceId: type('string.uuid'),
      'destinationId?': type('string.uuid'),
      'ignoreCache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(StreamPropertiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1Workspaces = os
  .route({
    method: 'GET',
    path: '/public/v1/workspaces',
    tags: ['public_workspaces', 'public', 'Workspaces'],
    summary: 'List workspaces',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      'workspaceIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    }),
  )
  .output(WorkspacesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicV1Workspaces = os
  .route({
    method: 'POST',
    path: '/public/v1/workspaces',
    tags: ['public_workspaces', 'public', 'Workspaces'],
    summary: 'Create a workspace',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceCreateRequestSchema)
  .output(WorkspaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1WorkspacesWorkspaceId = os
  .route({
    method: 'GET',
    path: '/public/v1/workspaces/{workspaceId}',
    tags: ['public_workspaces', 'public', 'Workspaces'],
    summary: 'Get Workspace details',
    successDescription: 'Get a Workspace by the id in the path.',
  })
  .input(type({ workspaceId: type('string.uuid') }))
  .output(WorkspaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePublicV1WorkspacesWorkspaceId = os
  .route({
    method: 'DELETE',
    path: '/public/v1/workspaces/{workspaceId}',
    tags: ['public_workspaces', 'public', 'Workspaces'],
    summary: 'Delete a Workspace',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully',
  })
  .input(type({ workspaceId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPublicV1WorkspacesWorkspaceId = os
  .route({
    method: 'PATCH',
    path: '/public/v1/workspaces/{workspaceId}',
    tags: ['public_workspaces', 'public', 'Workspaces'],
    summary: 'Update a workspace',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      workspaceId: type('string.uuid'),
      'name?': type('string').describe('Name of the workspace'),
      'notifications?': NotificationsConfigSchema,
      'regionId?': type('string.uuid'),
    }),
  )
  .output(WorkspaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPublicV1WorkspacesWorkspaceIdOauthCredentials = os
  .route({
    method: 'PUT',
    path: '/public/v1/workspaces/{workspaceId}/oauthCredentials',
    tags: ['public_workspaces', 'public', 'Workspaces'],
    summary: 'Create OAuth override credentials for a workspace and source type.',
    description:
      'Create/update a set of OAuth credentials to override the Airbyte-provided OAuth credentials used for source/destination OAuth.\nIn order to determine what the credential configuration needs to be, please see the connector specification of the relevant source/destination.',
    successDescription: 'OAuth credential override was successful.',
  })
  .input(
    type({
      workspaceId: type('string.uuid'),
      actorType: ActorTypeEnumSchema,
      name: type('string').describe('The name of the source i.e. google-ads'),
      configuration: OAuthCredentialsConfigurationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePublicV1WorkspacesWorkspaceIdOauthCredentialsActorTypeName = os
  .route({
    method: 'DELETE',
    path: '/public/v1/workspaces/{workspaceId}/oauthCredentials/{actorType}/{name}',
    tags: ['public_workspaces', 'public', 'Workspaces'],
    summary: 'Delete OAuth override credentials for a workspace and source/destination type.',
    description:
      'Delete a set of OAuth credentials that overrides the Airbyte-provided OAuth credentials used for source/destination OAuth.\n\n> 🚧Warning > > Deleting an override that is actively used by existing sources or destinations will cause those connectors to fail on their next sync and require re-authentication.',
    successStatus: 204,
    successDescription: 'OAuth credential override was deleted successfully.',
  })
  .input(
    type({
      workspaceId: type('string.uuid'),
      actorType: ActorTypeEnumSchema,
      name: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1PermissionsPermissionId = os
  .route({
    method: 'GET',
    path: '/public/v1/permissions/{permissionId}',
    tags: ['public_permissions', 'public', 'Permissions'],
    summary: 'Get Permission details',
    successDescription: 'Get a Permission by the id in the path.',
  })
  .input(type({ permissionId: type('string.uuid') }))
  .output(PermissionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePublicV1PermissionsPermissionId = os
  .route({
    method: 'DELETE',
    path: '/public/v1/permissions/{permissionId}',
    tags: ['public_permissions', 'public', 'Permissions'],
    summary: 'Delete a Permission',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully',
  })
  .input(type({ permissionId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPublicV1PermissionsPermissionId = os
  .route({
    method: 'PATCH',
    path: '/public/v1/permissions/{permissionId}',
    tags: ['public_permissions', 'public', 'Permissions'],
    summary: 'Update a permission',
    successDescription: 'Successful updated',
  })
  .input(type({ permissionId: type('string.uuid'), permissionType: PermissionTypeSchema }))
  .output(PermissionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1Permissions = os
  .route({
    method: 'GET',
    path: '/public/v1/permissions',
    tags: ['public_permissions', 'public', 'Permissions'],
    summary: 'List Permissions by user id',
    successDescription: 'List Permissions.',
  })
  .input(type({ 'userId?': type('string.uuid'), 'organizationId?': type('string.uuid') }))
  .output(PermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicV1Permissions = os
  .route({
    method: 'POST',
    path: '/public/v1/permissions',
    tags: ['public_permissions', 'public', 'Permissions'],
    summary: 'Create a permission',
    successDescription: 'Successful operation',
  })
  .input(PermissionCreateRequestSchema)
  .output(PermissionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1Organizations = os
  .route({
    method: 'GET',
    path: '/public/v1/organizations',
    tags: ['public_organizations', 'public', 'Organizations'],
    summary: 'List all organizations for a user',
    description: 'Lists users organizations.',
    successDescription: "List user's organizations.",
  })
  .output(OrganizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPublicV1OrganizationsOrganizationIdOauthCredentials = os
  .route({
    method: 'PUT',
    path: '/public/v1/organizations/{organizationId}/oauthCredentials',
    tags: ['public_organizations', 'public', 'Organizations'],
    summary: 'Create OAuth override credentials for an organization and source type.',
    description:
      'Create/update a set of OAuth credentials to override the Airbyte-provided OAuth credentials used for source/destination OAuth.\nIn order to determine what the credential configuration needs to be, please see the connector specification of the relevant source/destination.',
    successDescription: 'OAuth credential override was successful.',
  })
  .input(
    type({
      organizationId: type('string.uuid'),
      actorType: ActorTypeEnumSchema,
      name: type('string').describe('The name of the source i.e. google-ads'),
      configuration: OAuthCredentialsConfigurationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePublicV1OrganizationsOrganizationIdOauthCredentialsActorTypeName = os
  .route({
    method: 'DELETE',
    path: '/public/v1/organizations/{organizationId}/oauthCredentials/{actorType}/{name}',
    tags: ['public_organizations', 'public', 'Organizations'],
    summary: 'Delete OAuth override credentials for an organization and source/destination type.',
    description:
      'Delete a set of OAuth credentials that overrides the Airbyte-provided OAuth credentials used for source/destination OAuth.\n\n> 🚧Warning > > Deleting an override that is actively used by existing sources or destinations will cause those connectors to fail on their next sync and require re-authentication.',
    successStatus: 204,
    successDescription: 'OAuth credential override was deleted successfully.',
  })
  .input(
    type({
      organizationId: type('string.uuid'),
      actorType: ActorTypeEnumSchema,
      name: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1Users = os
  .route({
    method: 'GET',
    path: '/public/v1/users',
    tags: ['public_users', 'public', 'Users'],
    summary: 'List all users within an organization',
    description:
      'Organization Admin user can list all users within the same organization. Also provide filtering on a list of user IDs or/and a list of user emails.',
    successDescription: 'List Users.',
  })
  .input(
    type({
      organizationId: type('string.uuid'),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'emails?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.email[]'),
    }),
  )
  .output(UsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1Groups = os
  .route({
    method: 'GET',
    path: '/public/v1/groups',
    tags: ['public_groups', 'public', 'Groups'],
    summary: 'List groups',
    description: 'List all groups, optionally filtered by organization',
    successDescription: 'List Groups.',
  })
  .input(
    type({
      'organizationId?': type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    }),
  )
  .output(GroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicV1Groups = os
  .route({
    method: 'POST',
    path: '/public/v1/groups',
    tags: ['public_groups', 'public', 'Groups'],
    summary: 'Create group',
    description: 'Create a new group within an organization',
    successDescription: 'Group created successfully.',
  })
  .input(GroupCreateRequestSchema)
  .output(GroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1GroupsGroupId = os
  .route({
    method: 'GET',
    path: '/public/v1/groups/{groupId}',
    tags: ['public_groups', 'public', 'Groups'],
    summary: 'Get group details',
    description: 'Get a specific group by ID',
    successDescription: 'Get a Group by the id in the path.',
  })
  .input(type({ groupId: type('string.uuid') }))
  .output(GroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePublicV1GroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/public/v1/groups/{groupId}',
    tags: ['public_groups', 'public', 'Groups'],
    summary: 'Delete group',
    description: 'Delete a group and remove all associated memberships',
    successStatus: 204,
    successDescription: 'Group deleted successfully',
  })
  .input(type({ groupId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPublicV1GroupsGroupId = os
  .route({
    method: 'PATCH',
    path: '/public/v1/groups/{groupId}',
    tags: ['public_groups', 'public', 'Groups'],
    summary: 'Update group',
    description: 'Update an existing group',
    successDescription: 'Group updated successfully.',
  })
  .input(
    type({
      groupId: type('string.uuid'),
      'name?': type('string').describe('The updated name of the group'),
      'description?': type('string | null').describe('The updated description of the group'),
    }),
  )
  .output(GroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1GroupsGroupIdMembers = os
  .route({
    method: 'GET',
    path: '/public/v1/groups/{groupId}/members',
    tags: ['public_group_members', 'public', 'Groups'],
    summary: 'List group members',
    description: 'Get all members of a specific group',
    successDescription: 'List Group members.',
  })
  .input(
    type({
      groupId: type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    }),
  )
  .output(GroupMembersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicV1GroupsGroupIdMembers = os
  .route({
    method: 'POST',
    path: '/public/v1/groups/{groupId}/members',
    tags: ['public_group_members', 'public', 'Groups'],
    summary: 'Add member to group',
    description: 'Add a user to a group',
    successDescription: 'Member added successfully.',
  })
  .input(
    type({
      groupId: type('string.uuid'),
      userId: type('string.uuid').describe('The ID of the user to add to the group'),
    }),
  )
  .output(GroupMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePublicV1GroupsGroupIdMembersUserId = os
  .route({
    method: 'DELETE',
    path: '/public/v1/groups/{groupId}/members/{userId}',
    tags: ['public_group_members', 'public', 'Groups'],
    summary: 'Remove member from group',
    description: 'Remove a user from a group',
    successStatus: 204,
    successDescription: 'Member removed successfully',
  })
  .input(type({ groupId: type('string.uuid'), userId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1GroupsGroupIdPermissions = os
  .route({
    method: 'GET',
    path: '/public/v1/groups/{groupId}/permissions',
    tags: ['public_group_permissions', 'public', 'Groups'],
    summary: 'List group permissions',
    description: 'Get all permissions assigned to a group',
    successDescription: 'List Group permissions.',
  })
  .input(type({ groupId: type('string.uuid') }))
  .output(GroupPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicV1GroupsGroupIdPermissions = os
  .route({
    method: 'POST',
    path: '/public/v1/groups/{groupId}/permissions',
    tags: ['public_group_permissions', 'public', 'Groups'],
    summary: 'Create group permission',
    description: 'Assign a permission to a group',
    successDescription: 'Permission created successfully.',
  })
  .input(
    type({
      groupId: type('string.uuid'),
      permissionType: PermissionTypeSchema,
      'workspaceId?': type('string.uuid | null').describe(
        'Required for workspace-scoped permissions',
      ),
      'organizationId?': type('string.uuid | null').describe(
        'Required for organization-scoped permissions',
      ),
    }),
  )
  .output(GroupPermissionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePublicV1GroupsGroupIdPermissionsPermissionId = os
  .route({
    method: 'DELETE',
    path: '/public/v1/groups/{groupId}/permissions/{permissionId}',
    tags: ['public_group_permissions', 'public', 'Groups'],
    summary: 'Delete group permission',
    description: 'Remove a permission from a group',
    successStatus: 204,
    successDescription: 'Permission deleted successfully',
  })
  .input(type({ groupId: type('string.uuid'), permissionId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1Tags = os
  .route({
    method: 'GET',
    path: '/public/v1/tags',
    tags: ['public_tags', 'public', 'Tags'],
    summary: 'List all tags',
    description: 'Lists all tags',
    successDescription: 'List Tags.',
  })
  .input(
    type({
      'workspaceIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
    }),
  )
  .output(TagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicV1Tags = os
  .route({
    method: 'POST',
    path: '/public/v1/tags',
    tags: ['public_tags', 'public', 'Tags'],
    summary: 'Create a tag',
    description: 'Create a tag',
    successDescription: 'Successful operation',
  })
  .input(TagCreateRequestSchema)
  .output(TagResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1TagsTagId = os
  .route({
    method: 'GET',
    path: '/public/v1/tags/{tagId}',
    tags: ['public_tags', 'public', 'Tags'],
    summary: 'Get a tag',
    description: 'Get a tag',
    successDescription: 'Successful operation',
  })
  .input(type({ tagId: TagIdSchema }))
  .output(TagResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePublicV1TagsTagId = os
  .route({
    method: 'DELETE',
    path: '/public/v1/tags/{tagId}',
    tags: ['public_tags', 'public', 'Tags'],
    summary: 'Delete a tag',
    description: 'Delete a tag',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully',
  })
  .input(type({ tagId: TagIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPublicV1TagsTagId = os
  .route({
    method: 'PATCH',
    path: '/public/v1/tags/{tagId}',
    tags: ['public_tags', 'public', 'Tags'],
    summary: 'Update a tag',
    description: 'Update a tag',
    successDescription: 'Successful operation',
  })
  .input(type({ tagId: TagIdSchema, name: type('string'), color: type('string') }))
  .output(TagResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicV1EmbeddedWidgetToken = os
  .route({
    method: 'POST',
    path: '/public/v1/embedded/widget_token',
    tags: ['public', 'embedded_widget'],
    summary: 'Get a widget token for Airbyte Embedded',
    description:
      'Get a token for the embedded widget. This endpoint is only available when Airbyte Embedded is enabled.',
    successDescription: 'Success',
  })
  .input(EmbeddedWidgetRequestSchema)
  .output(EmbeddedWidgetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicV1EmbeddedScopedToken = os
  .route({
    method: 'POST',
    path: '/public/v1/embedded/scoped_token',
    tags: ['public', 'embedded_widget'],
    summary: 'Generate a scoped token for Airbyte Embedded',
    description: 'Generate a token scoped to an end-user workspace.',
    successDescription: 'Success',
  })
  .input(EmbeddedScopedTokenRequestSchema)
  .output(EmbeddedScopedTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicV1EmbeddedOrganizations = os
  .route({
    method: 'GET',
    path: '/public/v1/embedded/organizations',
    tags: ['public', 'embedded_widget'],
    summary: 'List organizations that a user has access to that have embedded enabled.',
    successDescription: 'Successfully retrieved organizations',
  })
  .output(EmbeddedOrganizationsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
