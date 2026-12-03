import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ASTResponseSchema,
  AnalyzeQueryResponseSchema,
  AuthorizationPostRequestSchema,
  AuthorizationSchema,
  AuthorizationsSchema,
  BucketMetadataManifestSchema,
  BucketSchema,
  BucketsSchema,
  CellSchema,
  CellWithViewPropertiesSchema,
  CheckSchema,
  ChecksSchema,
  ConfigSchema,
  CreateDashboardRequestSchema,
  DBRPCreateSchema,
  DBRPGetSchema,
  DBRPSchema,
  DBRPsSchema,
  DashboardSchema,
  DashboardWithViewPropertiesSchema,
  DashboardsSchema,
  DialectSchema,
  FileSchema,
  FlagsSchema,
  FluxResponseSchema,
  FluxSuggestionSchema,
  FluxSuggestionsSchema,
  HealthCheckSchema,
  IsOnboardingSchema,
  LabelCreateRequestSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  LabelsSchema,
  LanguageRequestSchema,
  LogsSchema,
  NotificationEndpointSchema,
  NotificationEndpointsSchema,
  NotificationRuleSchema,
  NotificationRulesSchema,
  OnboardingRequestSchema,
  OnboardingResponseSchema,
  OrganizationSchema,
  OrganizationsSchema,
  PasswordResetBodySchema,
  PatchRetentionRulesSchema,
  PostBucketRequestSchema,
  PostCheckSchema,
  PostNotificationEndpointSchema,
  PostNotificationRuleSchema,
  PostOrganizationRequestSchema,
  QuerySchema,
  ReadySchema,
  RemoteConnectionCreationRequestSchema,
  RemoteConnectionSchema,
  RemoteConnectionsSchema,
  ReplicationSchema,
  ReplicationsSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  RestoredBucketMappingsSchema,
  RoutesSchema,
  RunSchema,
  RunsSchema,
  ScraperTargetRequestSchema,
  ScraperTargetResponseSchema,
  ScraperTargetResponsesSchema,
  SecretKeysResponseSchema,
  SourceSchema,
  SourcesSchema,
  StackSchema,
  TaskCreateRequestSchema,
  TaskSchema,
  TaskStatusTypeSchema,
  TasksSchema,
  TelegrafPluginRequestSchema,
  TelegrafPluginsSchema,
  TelegrafSchema,
  TelegrafsSchema,
  TemplateApplySchema,
  TemplateExportByIDSchema,
  TemplateExportByNameSchema,
  TemplateSchema,
  TemplateSummarySchema,
  UserResponseSchema,
  UserSchema,
  UsersSchema,
  VariablePropertiesSchema,
  VariableSchema,
  VariablesSchema,
  ViewPropertiesSchema,
  ViewSchema,
  WritePrecisionSchema,
} from './components'

export const contract = {
  postSignin: oc.route({
    method: 'POST',
    path: '/signin',
    tags: ['Security and access endpoints', 'Signin'],
    summary: 'Create a user session.',
    description:
      "Authenticates [Basic authentication credentials](#section/Authentication/BasicAuthentication)\nfor a [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user),\nand then, if successful, generates a user session.\n\nTo authenticate a user, pass the HTTP `Authorization` header with the\n`Basic` scheme and the base64-encoded username and password.\nFor syntax and more information, see [Basic Authentication](#section/Authentication/BasicAuthentication) for\nsyntax and more information.\n\nIf authentication is successful, InfluxDB creates a new session for the user\nand then returns the session cookie in the `Set-Cookie` response header.\n\nInfluxDB stores user sessions in memory only.\nThey expire within ten minutes and during restarts of the InfluxDB instance.\n\n#### User sessions with authorizations\n\n- In InfluxDB Cloud, a user session inherits all the user's permissions for\n  the organization.\n- In InfluxDB OSS, a user session inherits all the user's permissions for all\n  the organizations that the user belongs to.\n\n#### Related endpoints\n\n- [Signout](#tag/Signout)\n",
    successStatus: 204,
    successDescription:
      'Success.\nThe user is authenticated.\nThe `Set-Cookie` response header contains the session cookie.\n',
  }),
  postSignout: oc.route({
    method: 'POST',
    path: '/signout',
    tags: ['Security and access endpoints', 'Signout'],
    summary: 'Expire a user session',
    description:
      "Expires a user session specified by a session cookie.\n\nUse this endpoint to expire a user session that was generated when the user\nauthenticated with the InfluxDB Developer Console (UI) or the `POST /api/v2/signin` endpoint.\n\nFor example, the `POST /api/v2/signout` endpoint represents the third step\nin the following three-step process\nto authenticate a user, retrieve the `user` resource, and then expire the session:\n\n1. Send a request with the user's [Basic authentication credentials](#section/Authentication/BasicAuthentication)\n   to the `POST /api/v2/signin` endpoint to create a user session and\n   generate a session cookie.\n2. Send a request to the `GET /api/v2/me` endpoint, passing the stored session cookie\n   from step 1 to retrieve user information.\n3. Send a request to the `POST /api/v2/signout` endpoint, passing the stored session\n   cookie to expire the session.\n\n_See the complete example in request samples._\n\nInfluxDB stores user sessions in memory only.\nIf a user doesn't sign out, then the user session automatically expires within ten minutes or\nduring a restart of the InfluxDB instance.\n\nTo learn more about cookies in HTTP requests, see\n[Mozilla Developer Network (MDN) Web Docs, HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies).\n\n#### Related endpoints\n\n- [Signin](#tag/Signin)\n",
    successStatus: 204,
    successDescription: 'Success. The session is expired.',
  }),
  getPing: oc.route({
    method: 'GET',
    path: '/ping',
    tags: ['Ping', 'System information endpoints'],
    summary: 'Get the status of the instance',
    description:
      "Retrieves the status and InfluxDB version of the instance.\n\nUse this endpoint to monitor uptime for the InfluxDB instance. The response\nreturns a HTTP `204` status code to inform you the instance is available.\n\n#### InfluxDB Cloud\n\n- Isn't versioned and doesn't return `X-Influxdb-Version` in the headers.\n\n#### Related guides\n\n- [Influx ping](https://docs.influxdata.com/influxdb/latest/reference/cli/influx/ping/)\n",
    successStatus: 204,
    successDescription: 'Success.\nHeaders contain InfluxDB version information.\n',
  }),
  get: oc
    .route({
      method: 'GET',
      path: '/',
      tags: ['Routes', 'System information endpoints'],
      summary: 'List all top level routes',
      description:
        'Retrieves all the top level routes for the InfluxDB API.\n\n#### Limitations\n\n- Only returns top level routes--for example, the response contains\n`"tasks":"/api/v2/tasks"`, and doesn\'t contain resource-specific routes\nfor tasks (`/api/v2/tasks/TASK_ID/...`).\n',
      successDescription:
        'Success.\nThe response body contains key-value pairs with the resource name and\ntop-level route.\n',
    })
    .output(RoutesSchema),
  getDbrps: oc
    .route({
      method: 'GET',
      path: '/dbrps',
      tags: ['DBRPs'],
      summary: 'List database retention policy mappings',
      description:
        'Lists database retention policy (DBRP) mappings.\n\n#### Related guide\n\n- [Database and retention policy mapping](https://docs.influxdata.com/influxdb/latest/reference/api/influxdb-1x/dbrp/)\n',
      successDescription:
        'Success. The response body contains a list of database retention policy mappings.',
    })
    .input(
      z.object({
        orgID: z.string().exactOptional(),
        org: z.string().exactOptional(),
        id: z.string().exactOptional(),
        bucketID: z.string().exactOptional(),
        default: z.stringbool().exactOptional(),
        db: z.string().exactOptional(),
        rp: z.string().exactOptional(),
      }),
    )
    .output(DBRPsSchema),
  postDbrps: oc
    .route({
      method: 'POST',
      path: '/dbrps',
      tags: ['DBRPs'],
      summary: 'Add a database retention policy mapping',
      description:
        'Creates a database retention policy (DBRP) mapping and returns the mapping.\n\nUse this endpoint to add InfluxDB 1.x API compatibility to your\nInfluxDB Cloud or InfluxDB OSS 2.x buckets. Your buckets must contain a\nDBRP mapping in order to query and write using the InfluxDB 1.x API.\nobject.\n\n#### Related guide\n\n- [Database and retention policy mapping](https://docs.influxdata.com/influxdb/latest/reference/api/influxdb-1x/dbrp/)\n',
      successStatus: 201,
      successDescription:
        'Created. The response body contains the database retention policy mapping.',
    })
    .input(DBRPCreateSchema)
    .output(DBRPSchema),
  getDbrpsDbrpID: oc
    .route({
      method: 'GET',
      path: '/dbrps/{dbrpID}',
      tags: ['DBRPs'],
      summary: 'Retrieve a database retention policy mapping',
      description:
        'Retrieves the specified retention policy (DBRP) mapping.\n\n#### Related guide\n\n- [Database and retention policy mapping](https://docs.influxdata.com/influxdb/latest/reference/api/influxdb-1x/dbrp/)\n',
      successDescription: 'Success. The response body contains the DBRP mapping.',
    })
    .input(
      z.object({
        dbrpID: z.string(),
        orgID: z.string().exactOptional(),
        org: z.string().exactOptional(),
      }),
    )
    .output(DBRPGetSchema),
  deleteDbrpsDbrpID: oc
    .route({
      method: 'DELETE',
      path: '/dbrps/{dbrpID}',
      tags: ['DBRPs'],
      summary: 'Delete a database retention policy',
      description:
        'Deletes the specified database retention policy (DBRP) mapping.\n\n#### Related guide\n\n- [Database and retention policy mapping](https://docs.influxdata.com/influxdb/latest/reference/api/influxdb-1x/dbrp/)\n',
      successStatus: 204,
      successDescription: 'Success. The delete is accepted.',
    })
    .input(
      z.object({
        dbrpID: z.string(),
        orgID: z.string().exactOptional(),
        org: z.string().exactOptional(),
      }),
    ),
  patchDbrpsDbrpID: oc
    .route({
      method: 'PATCH',
      path: '/dbrps/{dbrpID}',
      tags: ['DBRPs'],
      summary: 'Update a database retention policy mapping',
      successDescription: 'An updated mapping',
    })
    .input(
      z.object({
        dbrpID: z.string(),
        orgID: z.string().exactOptional(),
        org: z.string().exactOptional(),
        retention_policy: z
          .string()
          .meta({
            description:
              'A [retention policy](https://docs.influxdata.com/influxdb/v1.8/concepts/glossary/#retention-policy-rp) name.\nIdentifies the InfluxDB v1 retention policy mapping.\n',
          })
          .exactOptional(),
        default: z
          .boolean()
          .meta({
            description:
              "Set to `true` to use this DBRP mapping as the default retention policy\nfor the database (specified by the `database` property's value).\nTo remove the default mapping, set to `false`.\n",
          })
          .exactOptional(),
      }),
    )
    .output(DBRPGetSchema),
  getTelegrafPlugins: oc
    .route({
      method: 'GET',
      path: '/telegraf/plugins',
      tags: ['Telegraf Plugins'],
      summary: 'List all Telegraf plugins',
      successDescription: 'A list of Telegraf plugins.',
    })
    .input(z.object({ type: z.string().exactOptional() }))
    .output(TelegrafPluginsSchema),
  getTelegrafs: oc
    .route({
      method: 'GET',
      path: '/telegrafs',
      tags: ['Telegrafs'],
      summary: 'List all Telegraf configurations',
      successDescription: 'A list of Telegraf configurations',
    })
    .input(z.object({ orgID: z.string().exactOptional() }))
    .output(TelegrafsSchema),
  postTelegrafs: oc
    .route({
      method: 'POST',
      path: '/telegrafs',
      tags: ['Telegrafs'],
      summary: 'Create a Telegraf configuration',
      successStatus: 201,
      successDescription: 'Telegraf configuration created',
    })
    .input(TelegrafPluginRequestSchema)
    .output(TelegrafSchema),
  getTelegrafsTelegrafID: oc
    .route({
      method: 'GET',
      path: '/telegrafs/{telegrafID}',
      tags: ['Telegrafs'],
      summary: 'Retrieve a Telegraf configuration',
      successDescription: 'Telegraf configuration details',
    })
    .input(z.object({ telegrafID: z.string() }))
    .output(TelegrafSchema),
  putTelegrafsTelegrafID: oc
    .route({
      method: 'PUT',
      path: '/telegrafs/{telegrafID}',
      tags: ['Telegrafs'],
      summary: 'Update a Telegraf configuration',
      successDescription: 'An updated Telegraf configurations',
    })
    .input(
      z.object({
        telegrafID: z.string(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        plugins: z
          .array(
            z.object({
              type: z.string().exactOptional(),
              name: z.string().exactOptional(),
              alias: z.string().exactOptional(),
              description: z.string().exactOptional(),
              config: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        metadata: z.object({ buckets: z.array(z.string()).exactOptional() }).exactOptional(),
        config: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
      }),
    )
    .output(TelegrafSchema),
  deleteTelegrafsTelegrafID: oc
    .route({
      method: 'DELETE',
      path: '/telegrafs/{telegrafID}',
      tags: ['Telegrafs'],
      summary: 'Delete a Telegraf configuration',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(z.object({ telegrafID: z.string() })),
  getTelegrafsTelegrafIDLabels: oc
    .route({
      method: 'GET',
      path: '/telegrafs/{telegrafID}/labels',
      tags: ['Telegrafs'],
      summary: 'List all labels for a Telegraf config',
      successDescription: 'A list of all labels for a Telegraf config',
    })
    .input(z.object({ telegrafID: z.string() }))
    .output(LabelsResponseSchema),
  postTelegrafsTelegrafIDLabels: oc
    .route({
      method: 'POST',
      path: '/telegrafs/{telegrafID}/labels',
      tags: ['Telegrafs'],
      summary: 'Add a label to a Telegraf config',
      successStatus: 201,
      successDescription: 'The label added to the Telegraf config',
    })
    .input(
      z.object({
        telegrafID: z.string(),
        labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
      }),
    )
    .output(LabelResponseSchema),
  deleteTelegrafsTelegrafIDLabelsLabelID: oc
    .route({
      method: 'DELETE',
      path: '/telegrafs/{telegrafID}/labels/{labelID}',
      tags: ['Telegrafs'],
      summary: 'Delete a label from a Telegraf config',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(z.object({ telegrafID: z.string(), labelID: z.string() })),
  getTelegrafsTelegrafIDMembers: oc
    .route({
      method: 'GET',
      path: '/telegrafs/{telegrafID}/members',
      tags: ['Telegrafs'],
      summary: 'List all users with member privileges for a Telegraf config',
      successDescription: 'A list of Telegraf config members',
    })
    .input(z.object({ telegrafID: z.string() }))
    .output(ResourceMembersSchema),
  postTelegrafsTelegrafIDMembers: oc
    .route({
      method: 'POST',
      path: '/telegrafs/{telegrafID}/members',
      tags: ['Telegrafs'],
      summary: 'Add a member to a Telegraf config',
      successStatus: 201,
      successDescription: 'Member added to Telegraf config',
    })
    .input(
      z.object({
        telegrafID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceMemberSchema),
  deleteTelegrafsTelegrafIDMembersUserID: oc
    .route({
      method: 'DELETE',
      path: '/telegrafs/{telegrafID}/members/{userID}',
      tags: ['Telegrafs'],
      summary: 'Remove a member from a Telegraf config',
      successStatus: 204,
      successDescription: 'Member removed',
    })
    .input(z.object({ userID: z.string(), telegrafID: z.string() })),
  getTelegrafsTelegrafIDOwners: oc
    .route({
      method: 'GET',
      path: '/telegrafs/{telegrafID}/owners',
      tags: ['Telegrafs'],
      summary: 'List all owners of a Telegraf configuration',
      successDescription: 'Returns Telegraf configuration owners as a ResourceOwners list',
    })
    .input(z.object({ telegrafID: z.string() }))
    .output(ResourceOwnersSchema),
  postTelegrafsTelegrafIDOwners: oc
    .route({
      method: 'POST',
      path: '/telegrafs/{telegrafID}/owners',
      tags: ['Telegrafs'],
      summary: 'Add an owner to a Telegraf configuration',
      successStatus: 201,
      successDescription:
        'Telegraf configuration owner was added. Returns a ResourceOwner that references the User.',
    })
    .input(
      z.object({
        telegrafID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceOwnerSchema),
  deleteTelegrafsTelegrafIDOwnersUserID: oc
    .route({
      method: 'DELETE',
      path: '/telegrafs/{telegrafID}/owners/{userID}',
      tags: ['Telegrafs'],
      summary: 'Remove an owner from a Telegraf config',
      successStatus: 204,
      successDescription: 'Owner removed',
    })
    .input(z.object({ userID: z.string(), telegrafID: z.string() })),
  getVariablesVariableIDLabels: oc
    .route({
      method: 'GET',
      path: '/variables/{variableID}/labels',
      tags: ['Variables'],
      summary: 'List all labels for a variable',
      successDescription: 'A list of all labels for a variable',
    })
    .input(z.object({ variableID: z.string() }))
    .output(LabelsResponseSchema),
  postVariablesVariableIDLabels: oc
    .route({
      method: 'POST',
      path: '/variables/{variableID}/labels',
      tags: ['Variables'],
      summary: 'Add a label to a variable',
      successStatus: 201,
      successDescription: 'The newly added label',
    })
    .input(
      z.object({
        variableID: z.string(),
        labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
      }),
    )
    .output(LabelResponseSchema),
  deleteVariablesVariableIDLabelsLabelID: oc
    .route({
      method: 'DELETE',
      path: '/variables/{variableID}/labels/{labelID}',
      tags: ['Variables'],
      summary: 'Delete a label from a variable',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(z.object({ variableID: z.string(), labelID: z.string() })),
  postWrite: oc
    .route({
      method: 'POST',
      path: '/write',
      tags: ['Data I/O endpoints', 'Write'],
      summary: 'Write data',
      description:
        'Writes data to a bucket.\n\nUse this endpoint to send data in [line protocol](https://docs.influxdata.com/influxdb/latest/reference/syntax/line-protocol/) format to InfluxDB.\n\n#### InfluxDB Cloud\n\n- Does the following when you send a write request:\n\n  1. Validates the request and queues the write.\n  2. If queued, responds with _success_ (HTTP `2xx` status code); _error_ otherwise.\n  3. Handles the delete asynchronously and reaches eventual consistency.\n\n  To ensure that InfluxDB Cloud handles writes and deletes in the order you request them,\n  wait for a success response (HTTP `2xx` status code) before you send the next request.\n\n  Because writes and deletes are asynchronous, your change might not yet be readable\n  when you receive the response.\n\n#### InfluxDB OSS\n\n- Validates the request and handles the write synchronously.\n- If all points were written successfully, responds with HTTP `2xx` status code;\n  otherwise, returns the first line that failed.\n\n#### Required permissions\n\n- `write-buckets` or `write-bucket BUCKET_ID`.\n\n *`BUCKET_ID`* is the ID of the destination bucket.\n\n#### Rate limits (with InfluxDB Cloud)\n\n`write` rate limits apply.\nFor more information, see [limits and adjustable quotas](https://docs.influxdata.com/influxdb/cloud/account-management/limits/).\n\n#### Related guides\n\n- [Write data with the InfluxDB API](https://docs.influxdata.com/influxdb/latest/write-data/developer-tools/api)\n- [Optimize writes to InfluxDB](https://docs.influxdata.com/influxdb/latest/write-data/best-practices/optimize-writes/)\n- [Troubleshoot issues writing data](https://docs.influxdata.com/influxdb/latest/write-data/troubleshoot/)\n',
      successStatus: 204,
      successDescription:
        'Success.\n\n#### InfluxDB Cloud\n\n- Validated and queued the request.\n- Handles the write asynchronously - the write might not have completed yet.\n\n#### InfluxDB OSS\n\n- Successfully wrote all points in the batch.\n\n#### Related guides\n\n- [How to check for write errors](https://docs.influxdata.com/influxdb/latest/write-data/troubleshoot/)\n',
    })
    .input(
      z.object({
        org: z.string().meta({ description: 'The organization name or ID.' }),
        orgID: z.string().exactOptional(),
        bucket: z.string().meta({ description: 'The bucket name or ID.' }),
        precision: WritePrecisionSchema.exactOptional(),
      }),
    ),
  postDelete: oc
    .route({
      method: 'POST',
      path: '/delete',
      tags: ['Data I/O endpoints', 'Delete'],
      summary: 'Delete data',
      description:
        'Deletes data from a bucket.\n\nUse this endpoint to delete points from a bucket in a specified time range.\n\n#### InfluxDB Cloud\n\n- Does the following when you send a delete request:\n\n  1. Validates the request and queues the delete.\n  2. If queued, responds with _success_ (HTTP `2xx` status code); _error_ otherwise.\n  3. Handles the delete asynchronously and reaches eventual consistency.\n\nTo ensure that InfluxDB Cloud handles writes and deletes in the order you request them,\nwait for a success response (HTTP `2xx` status code) before you send the next request.\n\nBecause writes and deletes are asynchronous, your change might not yet be readable\nwhen you receive the response.\n\n#### InfluxDB OSS\n\n- Validates the request, handles the delete synchronously,\n  and then responds with success or failure.\n\n#### Required permissions\n\n- `write-buckets` or `write-bucket BUCKET_ID`.\n\n*`BUCKET_ID`* is the ID of the destination bucket.\n\n#### Rate limits (with InfluxDB Cloud)\n\n`write` rate limits apply.\nFor more information, see [limits and adjustable quotas](https://docs.influxdata.com/influxdb/cloud/account-management/limits/).\n\n#### Related guides\n\n- [Delete data](https://docs.influxdata.com/influxdb/latest/write-data/delete-data/)\n- Learn how to use [delete predicate syntax](https://docs.influxdata.com/influxdb/latest/reference/syntax/delete-predicate/).\n- Learn how InfluxDB handles [deleted tags](https://docs.influxdata.com/flux/v0.x/stdlib/influxdata/influxdb/schema/measurementtagkeys/)\n  and [deleted fields](https://docs.influxdata.com/flux/v0.x/stdlib/influxdata/influxdb/schema/measurementfieldkeys/).\n',
      successStatus: 204,
      successDescription:
        'Success.\n\n#### InfluxDB Cloud\n\n- Validated and queued the request.\n- Handles the delete asynchronously - the deletion might not have completed yet.\n\nAn HTTP `2xx` status code acknowledges that the write or delete is queued.\nTo ensure that InfluxDB Cloud handles writes and deletes in the order you request them,\nwait for a response before you send the next request.\n\nBecause writes are asynchronous, data might not yet be written\nwhen you receive the response.\n\n#### InfluxDB OSS\n\n- Deleted the data.\n',
    })
    .input(
      z.object({
        org: z.string().meta({ description: 'The organization name or ID.' }).exactOptional(),
        bucket: z.string().meta({ description: 'The bucket name or ID.' }).exactOptional(),
        orgID: z.string().meta({ description: 'The organization ID.' }).exactOptional(),
        bucketID: z.string().meta({ description: 'The bucket ID.' }).exactOptional(),
        start: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)).\nThe earliest time to delete from.\n',
          }),
        stop: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)).\nThe latest time to delete from.\n',
          }),
        predicate: z
          .string()
          .meta({
            description:
              'An expression in [delete predicate syntax](https://docs.influxdata.com/influxdb/latest/reference/syntax/delete-predicate/).\n',
            examples: ['tag1="value1" and (tag2="value2" and tag3!="value3")'],
          })
          .exactOptional(),
      }),
    ),
  getLabels: oc
    .route({
      method: 'GET',
      path: '/labels',
      tags: ['Labels'],
      summary: 'List all labels',
      successDescription: 'Success. The response body contains a list of labels.',
    })
    .input(z.object({ orgID: z.string().exactOptional() }))
    .output(LabelsResponseSchema),
  postLabels: oc
    .route({
      method: 'POST',
      path: '/labels',
      tags: ['Labels'],
      summary: 'Create a label',
      successStatus: 201,
      successDescription: 'Success. The label was created.',
    })
    .input(LabelCreateRequestSchema)
    .output(LabelResponseSchema),
  getLabelsLabelID: oc
    .route({
      method: 'GET',
      path: '/labels/{labelID}',
      tags: ['Labels'],
      summary: 'Retrieve a label',
      successDescription: 'Success. The response body contains the label.',
    })
    .input(z.object({ labelID: z.string() }))
    .output(LabelResponseSchema),
  deleteLabelsLabelID: oc
    .route({
      method: 'DELETE',
      path: '/labels/{labelID}',
      tags: ['Labels'],
      summary: 'Delete a label',
      successStatus: 204,
      successDescription: 'Success. The delete was accepted.',
    })
    .input(z.object({ labelID: z.string() })),
  patchLabelsLabelID: oc
    .route({
      method: 'PATCH',
      path: '/labels/{labelID}',
      tags: ['Labels'],
      summary: 'Update a label',
      successDescription: 'Success. The response body contains the updated label.',
    })
    .input(
      z.object({
        labelID: z.string(),
        name: z.string().exactOptional(),
        properties: z
          .record(
            z.string(),
            z
              .string()
              .meta({
                description:
                  'Key-value pairs associated with this label.\n\nTo remove a property, send an update with an empty value (`""`) for the key.\n',
              }),
          )
          .meta({ examples: [{ color: 'ffb3b3', description: 'this is a description' }] })
          .exactOptional(),
      }),
    )
    .output(LabelResponseSchema),
  getDashboardsDashboardID: oc
    .route({
      method: 'GET',
      path: '/dashboards/{dashboardID}',
      tags: ['Dashboards'],
      summary: 'Retrieve a dashboard',
      successDescription: 'Retrieve a single dashboard',
    })
    .input(z.object({ dashboardID: z.string(), include: z.literal('properties').exactOptional() }))
    .output(z.xor([DashboardSchema, DashboardWithViewPropertiesSchema])),
  deleteDashboardsDashboardID: oc
    .route({
      method: 'DELETE',
      path: '/dashboards/{dashboardID}',
      tags: ['Dashboards'],
      summary: 'Delete a dashboard',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(z.object({ dashboardID: z.string() })),
  patchDashboardsDashboardID: oc
    .route({
      method: 'PATCH',
      path: '/dashboards/{dashboardID}',
      tags: ['Dashboards'],
      summary: 'Update a dashboard',
      successDescription: 'Updated dashboard',
    })
    .input(
      z.object({
        dashboardID: z.string(),
        name: z
          .string()
          .meta({ description: 'optional, when provided will replace the name' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'optional, when provided will replace the description' })
          .exactOptional(),
        cells: CellWithViewPropertiesSchema.exactOptional(),
      }),
    )
    .output(DashboardSchema),
  postDashboardsDashboardIDCells: oc
    .route({
      method: 'POST',
      path: '/dashboards/{dashboardID}/cells',
      tags: ['Cells', 'Dashboards'],
      summary: 'Create a dashboard cell',
      successStatus: 201,
      successDescription: 'Cell successfully added',
    })
    .input(
      z.object({
        dashboardID: z.string(),
        name: z.string().exactOptional(),
        x: z.int32().exactOptional(),
        y: z.int32().exactOptional(),
        w: z.int32().exactOptional(),
        h: z.int32().exactOptional(),
        usingView: z
          .string()
          .meta({ description: 'Makes a copy of the provided view.' })
          .exactOptional(),
      }),
    )
    .output(CellSchema),
  putDashboardsDashboardIDCells: oc
    .route({
      method: 'PUT',
      path: '/dashboards/{dashboardID}/cells',
      tags: ['Cells', 'Dashboards'],
      summary: 'Replace cells in a dashboard',
      description:
        'Replaces all cells in a dashboard. This is used primarily to update the positional information of all cells.',
      successStatus: 201,
      successDescription: 'Replaced dashboard cells',
    })
    .input(z.object({ dashboardID: z.string() }))
    .output(DashboardSchema),
  deleteDashboardsDashboardIDCellsCellID: oc
    .route({
      method: 'DELETE',
      path: '/dashboards/{dashboardID}/cells/{cellID}',
      tags: ['Cells', 'Dashboards'],
      summary: 'Delete a dashboard cell',
      successStatus: 204,
      successDescription: 'Cell successfully deleted',
    })
    .input(z.object({ dashboardID: z.string(), cellID: z.string() })),
  patchDashboardsDashboardIDCellsCellID: oc
    .route({
      method: 'PATCH',
      path: '/dashboards/{dashboardID}/cells/{cellID}',
      tags: ['Cells', 'Dashboards'],
      summary: 'Update the non-positional information related to a cell',
      description:
        "Updates the non positional information related to a cell. Updates to a single cell's positional data could cause grid conflicts.",
      successDescription: 'Updated dashboard cell',
    })
    .input(
      z.object({
        dashboardID: z.string(),
        cellID: z.string(),
        x: z.int32().exactOptional(),
        y: z.int32().exactOptional(),
        w: z.int32().exactOptional(),
        h: z.int32().exactOptional(),
      }),
    )
    .output(CellSchema),
  getDashboardsDashboardIDCellsCellIDView: oc
    .route({
      method: 'GET',
      path: '/dashboards/{dashboardID}/cells/{cellID}/view',
      tags: ['Cells', 'Dashboards', 'Views'],
      summary: 'Retrieve the view for a cell',
      successDescription: 'A dashboard cells view',
    })
    .input(z.object({ dashboardID: z.string(), cellID: z.string() }))
    .output(ViewSchema),
  patchDashboardsDashboardIDCellsCellIDView: oc
    .route({
      method: 'PATCH',
      path: '/dashboards/{dashboardID}/cells/{cellID}/view',
      tags: ['Cells', 'Dashboards', 'Views'],
      summary: 'Update the view for a cell',
      successDescription: 'Updated cell view',
    })
    .input(
      z.object({
        dashboardID: z.string(),
        cellID: z.string(),
        links: z
          .object({ self: z.string().exactOptional() })
          .meta({ readOnly: true })
          .exactOptional(),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        properties: ViewPropertiesSchema,
      }),
    )
    .output(ViewSchema),
  getDashboardsDashboardIDLabels: oc
    .route({
      method: 'GET',
      path: '/dashboards/{dashboardID}/labels',
      tags: ['Dashboards'],
      summary: 'List all labels for a dashboard',
      successDescription: 'A list of all labels for a dashboard',
    })
    .input(z.object({ dashboardID: z.string() }))
    .output(LabelsResponseSchema),
  postDashboardsDashboardIDLabels: oc
    .route({
      method: 'POST',
      path: '/dashboards/{dashboardID}/labels',
      tags: ['Dashboards'],
      summary: 'Add a label to a dashboard',
      successStatus: 201,
      successDescription: 'The label added to the dashboard',
    })
    .input(
      z.object({
        dashboardID: z.string(),
        labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
      }),
    )
    .output(LabelResponseSchema),
  deleteDashboardsDashboardIDLabelsLabelID: oc
    .route({
      method: 'DELETE',
      path: '/dashboards/{dashboardID}/labels/{labelID}',
      tags: ['Dashboards'],
      summary: 'Delete a label from a dashboard',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(z.object({ dashboardID: z.string(), labelID: z.string() })),
  getDashboardsDashboardIDMembers: oc
    .route({
      method: 'GET',
      path: '/dashboards/{dashboardID}/members',
      tags: ['Dashboards'],
      summary: 'List all dashboard members',
      successDescription: 'A list of users who have member privileges for a dashboard',
    })
    .input(z.object({ dashboardID: z.string() }))
    .output(ResourceMembersSchema),
  postDashboardsDashboardIDMembers: oc
    .route({
      method: 'POST',
      path: '/dashboards/{dashboardID}/members',
      tags: ['Dashboards'],
      summary: 'Add a member to a dashboard',
      successStatus: 201,
      successDescription: 'Added to dashboard members',
    })
    .input(
      z.object({
        dashboardID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceMemberSchema),
  deleteDashboardsDashboardIDMembersUserID: oc
    .route({
      method: 'DELETE',
      path: '/dashboards/{dashboardID}/members/{userID}',
      tags: ['Dashboards'],
      summary: 'Remove a member from a dashboard',
      successStatus: 204,
      successDescription: 'Member removed',
    })
    .input(z.object({ userID: z.string(), dashboardID: z.string() })),
  getDashboardsDashboardIDOwners: oc
    .route({
      method: 'GET',
      path: '/dashboards/{dashboardID}/owners',
      tags: ['Dashboards'],
      summary: 'List all dashboard owners',
      successDescription: 'A list of users who have owner privileges for a dashboard',
    })
    .input(z.object({ dashboardID: z.string() }))
    .output(ResourceOwnersSchema),
  postDashboardsDashboardIDOwners: oc
    .route({
      method: 'POST',
      path: '/dashboards/{dashboardID}/owners',
      tags: ['Dashboards'],
      summary: 'Add an owner to a dashboard',
      successStatus: 201,
      successDescription: 'Added to dashboard owners',
    })
    .input(
      z.object({
        dashboardID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceOwnerSchema),
  deleteDashboardsDashboardIDOwnersUserID: oc
    .route({
      method: 'DELETE',
      path: '/dashboards/{dashboardID}/owners/{userID}',
      tags: ['Dashboards'],
      summary: 'Remove an owner from a dashboard',
      successStatus: 204,
      successDescription: 'Owner removed',
    })
    .input(z.object({ userID: z.string(), dashboardID: z.string() })),
  postQueryAst: oc
    .route({
      method: 'POST',
      path: '/query/ast',
      tags: ['Query'],
      summary: 'Generate a query Abstract Syntax Tree (AST)',
      description:
        'Analyzes a Flux query and returns a complete package source [Abstract Syntax\nTree (AST)](https://docs.influxdata.com/influxdb/latest/reference/glossary/#abstract-syntax-tree-ast)\nfor the query.\n\nUse this endpoint for deep query analysis such as debugging unexpected query\nresults.\n\nA Flux query AST provides a semantic, tree-like representation with contextual\ninformation about the query. The AST illustrates how the query is distributed\ninto different components for execution.\n\n#### Limitations\n\n-  The endpoint doesn\'t validate values in the query--for example:\n\n    The following sample Flux query has correct syntax, but contains an incorrect `from()` property key:\n\n    ```js\n    from(foo: "iot_center")\n        |> range(start: -90d)\n        |> filter(fn: (r) => r._measurement == "environment")\n    ```\n\n    The following sample JSON shows how to pass the query in the request body:\n\n    ```js\n    from(foo: "iot_center")\n    |> range(start: -90d)\n    |> filter(fn: (r) => r._measurement == "environment")\n    ```\n\n    The following code sample shows how to pass the query as JSON in the request body:\n\n    ```json\n    { "query": "from(foo: \\"iot_center\\")\\\n                    |> range(start: -90d)\\\n                    |> filter(fn: (r) => r._measurement == \\"environment\\")"\n    }\n    ```\n\n    Passing this to `/api/v2/query/ast` will return a successful response\n    with a generated AST.\n',
      successDescription:
        'Success.\nThe response body contains an Abstract Syntax Tree (AST) of the Flux query.\n',
    })
    .input(LanguageRequestSchema)
    .output(ASTResponseSchema),
  getQuerySuggestions: oc
    .route({
      method: 'GET',
      path: '/query/suggestions',
      tags: ['Query'],
      summary: 'List Flux query suggestions',
      description:
        'Lists Flux query suggestions. Each suggestion contains a\n[Flux function](https://docs.influxdata.com/flux/v0.x/stdlib/all-functions/)\nname and parameters.\n\nUse this endpoint to retrieve a list of Flux query suggestions used in the\nInfluxDB Flux Query Builder.\n\n#### Limitations\n\n- When writing a query, avoid using `_functionName()` helper functions\nexposed by this endpoint.  Helper function names have an underscore (`_`)\nprefix and aren\'t meant to be used directly in queries--for example:\n\n  - To sort on a column and keep the top n records, use the\n    `top(n, columns=["_value"], tables=<-)` function instead of the `_sortLimit`\n    helper function. `top` uses `_sortLimit`.\n\n#### Related Guides\n\n- [List of all Flux functions](https://docs.influxdata.com/flux/v0.x/stdlib/all-functions/)\n',
      successDescription:
        'Success.\nThe response body contains a list of Flux query suggestions--function\nnames used in the Flux Query Builder autocomplete suggestions.\n',
    })
    .output(FluxSuggestionsSchema),
  getQuerySuggestionsName: oc
    .route({
      method: 'GET',
      path: '/query/suggestions/{name}',
      tags: ['Query'],
      summary: 'Retrieve a query suggestion for a branching suggestion',
      description:
        'Retrieves a query suggestion that contains the name and parameters of the\nrequested function.\n\nUse this endpoint to pass a branching suggestion (a Flux function name) and\nretrieve the parameters of the requested function.\n\n#### Limitations\n\n- Use `/api/v2/query/suggestions/{name}` (without a trailing slash).\n`/api/v2/query/suggestions/{name}/` (note the trailing slash) results in a\nHTTP `301 Moved Permanently` status.\n\n- The function `name` must exist and must be spelled correctly.\n\n#### Related Guides\n\n- [List of all Flux functions](https://docs.influxdata.com/flux/v0.x/stdlib/all-functions/)\n',
      successDescription:
        'Success.\nThe response body contains the function name and parameters.\n',
    })
    .input(z.object({ name: z.string() }))
    .output(FluxSuggestionSchema),
  postQueryAnalyze: oc
    .route({
      method: 'POST',
      path: '/query/analyze',
      tags: ['Query'],
      summary: 'Analyze a Flux query',
      description:
        'Analyzes a [Flux query](https://docs.influxdata.com/flux/v0.x/) for syntax\nerrors and returns the list of errors.\n\nIn the following sample query, `from()` is missing the property key.\n\n    ```json\n    { "query": "from(: \\"iot_center\\")\\\n                |> range(start: -90d)\\\n                |> filter(fn: (r) => r._measurement == \\"environment\\")",\n      "type": "flux"\n    }\n    ```\n\nIf you pass this in a request to the `/api/v2/analyze` endpoint,\nInfluxDB returns an `errors` list that contains an error object for the missing key.\n\n#### Limitations\n\n-  The endpoint doesn\'t validate values in the query--for example:\n\n  - The following sample query has correct syntax, but contains an incorrect `from()` property key:\n\n    ```json\n    { "query": "from(foo: \\"iot_center\\")\\\n                |> range(start: -90d)\\\n                |> filter(fn: (r) => r._measurement == \\"environment\\")",\n      "type": "flux"\n    }\n    ```\n\n    If you pass this in a request to the `/api/v2/analyze` endpoint,\n    InfluxDB returns an empty `errors` list.\n',
      successDescription:
        'Success.\nThe response body contains the list of `errors`.\nIf the query syntax is valid, the endpoint returns an empty `errors` list.\n',
    })
    .input(QuerySchema)
    .output(AnalyzeQueryResponseSchema),
  postQuery: oc
    .route({
      method: 'POST',
      path: '/query',
      tags: ['Data I/O endpoints', 'Query'],
      summary: 'Query data',
      description:
        'Retrieves data from buckets.\n\nUse this endpoint to send a Flux query request and retrieve data from a bucket.\n\n#### Rate limits (with InfluxDB Cloud)\n\n`read` rate limits apply.\nFor more information, see [limits and adjustable quotas](https://docs.influxdata.com/influxdb/cloud/account-management/limits/).\n\n#### Related guides\n\n- [Query with the InfluxDB API](https://docs.influxdata.com/influxdb/latest/query-data/execute-queries/influx-api/)\n- [Get started with Flux](https://docs.influxdata.com/flux/v0.x/get-started/)\n',
      successDescription: 'Success. The response body contains query results.',
    })
    .input(
      z.object({
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        extern: FileSchema.exactOptional(),
        query: z.string().meta({ description: 'The query script to execute.' }),
        type: z
          .literal('flux')
          .meta({ description: 'The type of query. Must be "flux".' })
          .exactOptional(),
        params: z
          .any()
          .meta({
            description:
              'Key-value pairs passed as parameters during query execution.\n\nTo use parameters in your query, pass a _`query`_ with `params` references (in dot notation)--for example:\n\n```json\n  query: "from(bucket: params.mybucket)\\\n              |> range(start: params.rangeStart) |> limit(n:1)"\n```\n\nand pass _`params`_ with the key-value pairs--for example:\n\n```json\n  params: {\n    "mybucket": "environment",\n    "rangeStart": "-30d"\n  }\n```\n\nDuring query execution, InfluxDB passes _`params`_ to your script and substitutes the values.\n\n#### Limitations\n\n- If you use _`params`_, you can\'t use _`extern`_.\n',
          })
          .exactOptional(),
        dialect: DialectSchema.exactOptional(),
        now: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Specifies the time that should be reported as `now` in the query.\nDefault is the server `now` time.\n',
          })
          .exactOptional(),
      }),
    ),
  getBuckets: oc
    .route({
      method: 'GET',
      path: '/buckets',
      tags: ['Buckets'],
      summary: 'List buckets',
      description:
        'Lists [buckets](https://docs.influxdata.com/influxdb/latest/reference/glossary/#bucket).\n\nInfluxDB retrieves buckets owned by the\n[organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization)\nassociated with the authorization\n([API token](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token)).\nTo limit which buckets are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all buckets up to the\ndefault `limit`.\n\n#### InfluxDB OSS\n\n- If you use an _[operator token](https://docs.influxdata.com/influxdb/latest/security/tokens/#operator-token)_\n  to authenticate your request, InfluxDB retrieves resources for _all\n  organizations_ in the instance.\n  To retrieve resources for only a specific organization, use the\n  `org` parameter or the `orgID` parameter to specify the organization.\n\n#### Required permissions\n\n| Action                    | Permission required |\n|:--------------------------|:--------------------|\n| Retrieve _user buckets_   | `read-buckets`      |\n| Retrieve [_system buckets_](https://docs.influxdata.com/influxdb/latest/reference/internals/system-buckets/) | `read-orgs`         |\n\n#### Related Guides\n\n- [Manage buckets](https://docs.influxdata.com/influxdb/latest/organizations/buckets/)\n',
      successDescription: 'Success.\nThe response body contains a list of `buckets`.\n',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        after: z.string().exactOptional(),
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        name: z.string().exactOptional(),
        id: z.string().exactOptional(),
      }),
    )
    .output(BucketsSchema),
  postBuckets: oc
    .route({
      method: 'POST',
      path: '/buckets',
      tags: ['Buckets'],
      summary: 'Create a bucket',
      description:
        'Creates a [bucket](https://docs.influxdata.com/influxdb/latest/reference/glossary/#bucket)\nand returns the bucket resource.\nThe default data\n[retention period](https://docs.influxdata.com/influxdb/latest/reference/glossary/#retention-period)\nis 30 days.\n\n#### InfluxDB OSS\n\n- A single InfluxDB OSS instance supports active writes or queries for\napproximately 20 buckets across all organizations at a given time.\nReading or writing to more than 20 buckets at a time can adversely affect\nperformance.\n\n#### Limitations\n\n- InfluxDB Cloud Free Plan allows users to create up to two buckets.\nExceeding the bucket quota will result in an HTTP `403` status code.\nFor additional information regarding InfluxDB Cloud offerings, see\n[InfluxDB Cloud Pricing](https://www.influxdata.com/influxdb-cloud-pricing/).\n\n#### Related Guides\n\n- [Create a bucket](https://docs.influxdata.com/influxdb/latest/organizations/buckets/create-bucket/)\n- [Create bucket CLI reference](https://docs.influxdata.com/influxdb/latest/reference/cli/influx/bucket/create)\n',
      successStatus: 201,
      successDescription: 'Success.\nThe bucket is created.\n',
    })
    .input(PostBucketRequestSchema)
    .output(BucketSchema),
  getBucketsBucketID: oc
    .route({
      method: 'GET',
      path: '/buckets/{bucketID}',
      tags: ['Buckets'],
      summary: 'Retrieve a bucket',
      description:
        'Retrieves a bucket.\n\nUse this endpoint to retrieve information for a specific bucket.\n',
      successDescription: 'Success.\nThe response body contains the bucket information.\n',
    })
    .input(z.object({ bucketID: z.string() }))
    .output(BucketSchema),
  deleteBucketsBucketID: oc
    .route({
      method: 'DELETE',
      path: '/buckets/{bucketID}',
      tags: ['Buckets'],
      summary: 'Delete a bucket',
      description:
        'Deletes a bucket and all associated records.\n\n#### InfluxDB Cloud\n\n- Does the following when you send a delete request:\n\n  1. Validates the request and queues the delete.\n  2. Returns an HTTP `204` status code if queued; _error_ otherwise.\n  3. Handles the delete asynchronously.\n\n#### InfluxDB OSS\n\n- Validates the request, handles the delete synchronously,\nand then responds with success or failure.\n\n#### Limitations\n\n- Only one bucket can be deleted per request.\n\n#### Related Guides\n\n- [Delete a bucket](https://docs.influxdata.com/influxdb/latest/organizations/buckets/delete-bucket/#delete-a-bucket-in-the-influxdb-ui)\n',
      successStatus: 204,
      successDescription:
        'Success.\n\n#### InfluxDB Cloud\n  - The bucket is queued for deletion.\n\n#### InfluxDB OSS\n  - The bucket is deleted.\n',
    })
    .input(z.object({ bucketID: z.string() })),
  patchBucketsBucketID: oc
    .route({
      method: 'PATCH',
      path: '/buckets/{bucketID}',
      tags: ['Buckets'],
      summary: 'Update a bucket',
      description:
        "Updates a bucket.\n\nUse this endpoint to update properties\n(`name`, `description`, and `retentionRules`) of a bucket.\n\n#### InfluxDB Cloud\n\n- Requires the `retentionRules` property in the request body. If you don't\nprovide `retentionRules`, InfluxDB responds with an HTTP `403` status code.\n\n#### InfluxDB OSS\n\n- Doesn't require `retentionRules`.\n\n#### Related Guides\n\n- [Update a bucket](https://docs.influxdata.com/influxdb/latest/organizations/buckets/update-bucket/)\n",
      successDescription: 'An updated bucket',
    })
    .input(
      z.object({
        bucketID: z.string(),
        name: z.string().meta({ description: 'The name of the bucket.\n' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the bucket.\n' })
          .exactOptional(),
        retentionRules: PatchRetentionRulesSchema.exactOptional(),
      }),
    )
    .output(BucketSchema),
  getBucketsBucketIDLabels: oc
    .route({
      method: 'GET',
      path: '/buckets/{bucketID}/labels',
      tags: ['Buckets'],
      summary: 'List all labels for a bucket',
      description:
        'Lists all labels for a bucket.\n\nLabels are objects that contain `labelID`, `name`, `description`, and `color`\nkey-value pairs. They may be used for grouping and filtering InfluxDB\nresources.\nLabels are also capable of grouping across different resources--for example,\nyou can apply a label named `air_sensor` to a bucket and a task to quickly\norganize resources.\n\n#### Related guides\n\n- Use the [`/api/v2/labels` InfluxDB API endpoint](#tag/Labels) to retrieve and manage labels.\n- [Manage labels in the InfluxDB UI](https://docs.influxdata.com/influxdb/latest/visualize-data/labels/)\n',
      successDescription:
        'Success.\nThe response body contains a list of all labels for the bucket.\n',
    })
    .input(z.object({ bucketID: z.string() }))
    .output(LabelsResponseSchema),
  postBucketsBucketIDLabels: oc
    .route({
      method: 'POST',
      path: '/buckets/{bucketID}/labels',
      tags: ['Buckets'],
      summary: 'Add a label to a bucket',
      description:
        "Adds a label to a bucket and returns the new label information.\n\nLabels are objects that contain `labelID`, `name`, `description`, and `color`\nkey-value pairs. They may be used for grouping and filtering across one or\nmore kinds of **resources**--for example, you can apply a label named\n`air_sensor` to a bucket and a task to quickly organize resources.\n\n#### Limitations\n\n- Before adding a label to a bucket, you must create the label if you\n  haven't already. To create a label with the InfluxDB API, send a `POST`\n  request to the [`/api/v2/labels` endpoint](#operation/PostLabels)).\n\n#### Related guides\n\n- Use the [`/api/v2/labels` InfluxDB API endpoint](#tag/Labels) to retrieve and manage labels.\n- [Manage labels in the InfluxDB UI](https://docs.influxdata.com/influxdb/latest/visualize-data/labels/)\n",
      successStatus: 201,
      successDescription: 'Success.\nThe response body contains the label information.\n',
    })
    .input(
      z.object({
        bucketID: z.string(),
        labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
      }),
    )
    .output(LabelResponseSchema),
  deleteBucketsBucketIDLabelsLabelID: oc
    .route({
      method: 'DELETE',
      path: '/buckets/{bucketID}/labels/{labelID}',
      tags: ['Buckets'],
      summary: 'Delete a label from a bucket',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(z.object({ bucketID: z.string(), labelID: z.string() })),
  getBucketsBucketIDMembers: oc
    .route({
      method: 'GET',
      path: '/buckets/{bucketID}/members',
      tags: ['Buckets'],
      summary: 'List all users with member privileges for a bucket',
      description:
        'Lists all users for a bucket.\n\nInfluxDB [users](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) have\npermission to access InfluxDB.\n\n[Members](https://docs.influxdata.com/influxdb/latest/reference/glossary/#member) are users in\nan organization with access to the specified resource.\n\nUse this endpoint to retrieve all users with access to a bucket.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/latest/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/latest/organizations/members/)\n',
      successDescription:
        'Success.\nThe response body contains a list of all users for the bucket.\n',
    })
    .input(z.object({ bucketID: z.string() }))
    .output(ResourceMembersSchema),
  postBucketsBucketIDMembers: oc
    .route({
      method: 'POST',
      path: '/buckets/{bucketID}/members',
      tags: ['Buckets'],
      summary: 'Add a member to a bucket',
      description:
        'Add a user to a bucket and return the new user information.\n\nInfluxDB [users](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) have\npermission to access InfluxDB.\n\n[Members](https://docs.influxdata.com/influxdb/latest/reference/glossary/#member) are users in\nan organization.\n\nUse this endpoint to give a user member privileges to a bucket.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/latest/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/latest/organizations/members/)\n',
      successStatus: 201,
      successDescription: 'Success.\nThe response body contains the user information.\n',
    })
    .input(
      z.object({
        bucketID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceMemberSchema),
  deleteBucketsBucketIDMembersUserID: oc
    .route({
      method: 'DELETE',
      path: '/buckets/{bucketID}/members/{userID}',
      tags: ['Buckets'],
      summary: 'Remove a member from a bucket',
      description:
        "Removes a member from a bucket.\n\nUse this endpoint to remove a user's member privileges from a bucket. This\nremoves the user's `read` and `write` permissions for the bucket.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/latest/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/latest/organizations/members/)\n",
      successStatus: 204,
      successDescription: 'Success.\nThe user is no longer a member of the bucket.\n',
    })
    .input(z.object({ userID: z.string(), bucketID: z.string() })),
  getBucketsBucketIDOwners: oc
    .route({
      method: 'GET',
      path: '/buckets/{bucketID}/owners',
      tags: ['Buckets'],
      summary: 'List all owners of a bucket',
      description:
        "Lists all [owners](https://docs.influxdata.com/influxdb/latest/reference/glossary/#owner)\nof a bucket.\n\nBucket owners have permission to delete buckets and remove user and member\npermissions from the bucket.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Owner permissions are separate from API token permissions.\n- Owner permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `read-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to retrieve a\nlist of owners for.\n\n#### Related endpoints\n\n- [Authorizations](#tag/Authorizations-(API-tokens))\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/latest/users/)\n",
      successDescription:
        'Success.\nThe response body contains a list of all owners for the bucket.\n',
    })
    .input(z.object({ bucketID: z.string() }))
    .output(ResourceOwnersSchema),
  postBucketsBucketIDOwners: oc
    .route({
      method: 'POST',
      path: '/buckets/{bucketID}/owners',
      tags: ['Buckets'],
      summary: 'Add an owner to a bucket',
      description:
        "Adds an owner to a bucket and returns the [owners](https://docs.influxdata.com/influxdb/latest/reference/glossary/#owner)\nwith role and user detail.\n\nUse this endpoint to create a _resource owner_ for the bucket.\nBucket owners have permission to delete buckets and remove user and member\npermissions from the bucket.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Owner permissions are separate from API token permissions.\n- Owner permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to add\n  an owner for.\n\n#### Related endpoints\n\n- [Authorizations](#tag/Authorizations-(API-tokens))\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/latest/users/)\n",
      successStatus: 201,
      successDescription:
        'Created.\nThe bucket `owner` role is assigned to the user.\nThe response body contains the resource owner with\nrole and user detail.\n',
    })
    .input(
      z.object({
        bucketID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceOwnerSchema),
  deleteBucketsBucketIDOwnersUserID: oc
    .route({
      method: 'DELETE',
      path: '/buckets/{bucketID}/owners/{userID}',
      tags: ['Buckets'],
      summary: 'Remove an owner from a bucket',
      description:
        "Removes an owner from a bucket.\n\nUse this endpoint to remove a user's `owner` role for a bucket.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Owner permissions are separate from API token permissions.\n- Owner permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to remove an owner\nfrom.\n\n#### Related endpoints\n\n- [Authorizations](#tag/Authorizations-(API-tokens))\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/latest/users/)\n",
      successStatus: 204,
      successDescription: 'Success.\nThe user is no longer an owner of the bucket.\n',
    })
    .input(z.object({ userID: z.string(), bucketID: z.string() })),
  getOrgs: oc
    .route({
      method: 'GET',
      path: '/orgs',
      tags: ['Organizations', 'Security and access endpoints'],
      summary: 'List organizations',
      description:
        'Lists [organizations](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization/).\n\nTo limit which organizations are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all organizations up to the default `limit`.\n\n#### InfluxDB Cloud\n\n- Only returns the organization that owns the token passed in the request.\n\n#### Related guides\n\n- [View organizations](https://docs.influxdata.com/influxdb/latest/organizations/view-orgs/)\n',
      successDescription: 'Success. The response body contains a list of organizations.',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        descending: z.stringbool().default(false).exactOptional(),
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        userID: z.string().exactOptional(),
      }),
    )
    .output(OrganizationsSchema),
  postOrgs: oc
    .route({
      method: 'POST',
      path: '/orgs',
      tags: ['Organizations'],
      summary: 'Create an organization',
      description:
        "Creates an [organization](https://docs.influxdata.com/influxdb/latest/reference/glossary/#organization)\nand returns the newly created organization.\n\n#### InfluxDB Cloud\n\n- Doesn't allow you to use this endpoint to create organizations.\n\n#### Related guides\n\n- [Manage organizations](https://docs.influxdata.com/influxdb/latest/organizations)\n",
      successStatus: 201,
      successDescription: 'Created. The response body contains the organization information.',
    })
    .input(PostOrganizationRequestSchema)
    .output(OrganizationSchema),
  getOrgsOrgID: oc
    .route({
      method: 'GET',
      path: '/orgs/{orgID}',
      tags: ['Organizations', 'Security and access endpoints'],
      summary: 'Retrieve an organization',
      description:
        'Retrieves an organization.\n\nUse this endpoint to retrieve information for a specific organization.\n\n#### Related guides\n\n- [View organizations](https://docs.influxdata.com/influxdb/latest/organizations/view-orgs/)\n',
      successDescription: 'Success.\nThe response body contains the organization information.\n',
    })
    .input(z.object({ orgID: z.string() }))
    .output(OrganizationSchema),
  deleteOrgsOrgID: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{orgID}',
      tags: ['Organizations'],
      summary: 'Delete an organization',
      description:
        "Deletes an organization.\n\nDeleting an organization from InfluxDB Cloud can't be undone.\nOnce deleted, all data associated with the organization is removed.\n\n#### InfluxDB Cloud\n\n- Does the following when you send a delete request:\n\n  1. Validates the request and queues the delete.\n  2. Returns an HTTP `204` status code if queued; _error_ otherwise.\n  3. Handles the delete asynchronously.\n\n#### InfluxDB OSS\n\n- Validates the request, handles the delete synchronously,\nand then responds with success or failure.\n\n#### Limitations\n\n- Only one organization can be deleted per request.\n\n#### Related guides\n\n- [Delete organizations](https://docs.influxdata.com/influxdb/latest/organizations/delete-orgs/)\n",
      successStatus: 204,
      successDescription:
        'Success.\n\n#### InfluxDB Cloud\n  - The organization is queued for deletion.\n\n#### InfluxDB OSS\n  - The organization is deleted.\n',
    })
    .input(z.object({ orgID: z.string() })),
  patchOrgsOrgID: oc
    .route({
      method: 'PATCH',
      path: '/orgs/{orgID}',
      tags: ['Organizations'],
      summary: 'Update an organization',
      description:
        'Updates an organization.\n\nUse this endpoint to update properties\n(`name`, `description`) of an organization.\n\nUpdating an organization’s name affects all resources that reference the\norganization by name, including the following:\n\n- Queries\n- Dashboards\n- Tasks\n- Telegraf configurations\n- Templates\n\nIf you change an organization name, be sure to update the organization name\nin these resources as well.\n\n#### Related Guides\n\n- [Update an organization](https://docs.influxdata.com/influxdb/latest/organizations/update-org/)\n',
      successDescription: 'Success. The response body contains the updated organization.',
    })
    .input(
      z.object({
        orgID: z.string(),
        name: z.string().meta({ description: 'The name of the organization.\n' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the organization.\n' })
          .exactOptional(),
      }),
    )
    .output(OrganizationSchema),
  getOrgsOrgIDSecrets: oc
    .route({
      method: 'GET',
      path: '/orgs/{orgID}/secrets',
      tags: ['Secrets', 'Security and access endpoints'],
      summary: 'List all secret keys for an organization',
      successDescription: 'A list of all secret keys',
    })
    .input(z.object({ orgID: z.string() }))
    .output(SecretKeysResponseSchema),
  patchOrgsOrgIDSecrets: oc
    .route({
      method: 'PATCH',
      path: '/orgs/{orgID}/secrets',
      tags: ['Secrets'],
      summary: 'Update secrets in an organization',
      successStatus: 204,
      successDescription: 'Keys successfully patched',
    })
    .input(z.object({ orgID: z.string() })),
  getOrgsOrgIDMembers: oc
    .route({
      method: 'GET',
      path: '/orgs/{orgID}/members',
      tags: ['Organizations', 'Security and access endpoints'],
      summary: 'List all members of an organization',
      description:
        "Lists all users that belong to an organization.\n\nInfluxDB [users](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) have\npermission to access InfluxDB.\n\n[Members](https://docs.influxdata.com/influxdb/latest/reference/glossary/#member) are users\nwithin the organization.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Member permissions are separate from API token permissions.\n- Member permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `read-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to retrieve\nmembers for.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/latest/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/latest/organizations/members/)\n",
      successDescription:
        'Success.\nThe response body contains a list of all users within the organization.\n',
    })
    .input(z.object({ orgID: z.string() }))
    .output(ResourceMembersSchema),
  postOrgsOrgIDMembers: oc
    .route({
      method: 'POST',
      path: '/orgs/{orgID}/members',
      tags: ['Organizations'],
      summary: 'Add a member to an organization',
      description:
        "Add a user to an organization.\n\nInfluxDB [users](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) have\npermission to access InfluxDB.\n\n[Members](https://docs.influxdata.com/influxdb/latest/reference/glossary/#member) are users\nwithin the organization.\n\n#### InfluxDB Cloud\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Member permissions are separate from API token permissions.\n- Member permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to add a member to.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/latest/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/latest/organizations/members/)\n",
      successStatus: 201,
      successDescription: 'Success.\nThe response body contains the user information.\n',
    })
    .input(
      z.object({
        orgID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceMemberSchema),
  deleteOrgsOrgIDMembersUserID: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{orgID}/members/{userID}',
      tags: ['Organizations', 'Security and access endpoints'],
      summary: 'Remove a member from an organization',
      description:
        "Removes a member from an organization.\n\nUse this endpoint to remove a user's member privileges for an organization.\nRemoving member privileges removes the user's `read` and `write` permissions\nfrom the organization.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Member permissions are separate from API token permissions.\n- Member permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to remove an\nowner from.\n\n#### Related guides\n\n- [Manage members](https://docs.influxdata.com/influxdb/latest/organizations/members/)\n",
      successStatus: 204,
      successDescription: 'Success.\nThe user is no longer a member of the organization.\n',
    })
    .input(z.object({ userID: z.string(), orgID: z.string() })),
  getOrgsOrgIDOwners: oc
    .route({
      method: 'GET',
      path: '/orgs/{orgID}/owners',
      tags: ['Organizations', 'Security and access endpoints'],
      summary: 'List all owners of an organization',
      description:
        "Lists all owners of an organization.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Required permissions\n\n- `read-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to retrieve a\nlist of owners from.\n",
      successDescription: 'A list of organization owners',
    })
    .input(z.object({ orgID: z.string() }))
    .output(ResourceOwnersSchema),
  postOrgsOrgIDOwners: oc
    .route({
      method: 'POST',
      path: '/orgs/{orgID}/owners',
      tags: ['Organizations'],
      summary: 'Add an owner to an organization',
      description:
        "Adds an owner to an organization.\n\nUse this endpoint to assign the organization `owner` role to a user.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to add an owner for.\n\n#### Related endpoints\n\n- [Authorizations](#tag/Authorizations-(API-tokens))\n",
      successStatus: 201,
      successDescription:
        'Success. The user is an owner of the organization.\nThe response body contains the owner with role and user detail.\n',
    })
    .input(
      z.object({
        orgID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceOwnerSchema),
  deleteOrgsOrgIDOwnersUserID: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{orgID}/owners/{userID}',
      tags: ['Organizations', 'Security and access endpoints'],
      summary: 'Remove an owner from an organization',
      description:
        "Removes an [owner](https://docs.influxdata.com/influxdb/latest/reference/glossary/#owner) from\nthe organization.\n\nOrganization owners have permission to delete organizations and remove user and member\npermissions from the organization.\n\n#### InfluxDB Cloud\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Owner permissions are separate from API token permissions.\n- Owner permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to\nremove an owner from.\n\n#### Related endpoints\n- [Authorizations](#tag/Authorizations-(API-tokens))\n",
      successStatus: 204,
      successDescription: 'Success.\nThe user is no longer an owner of the organization.\n',
    })
    .input(z.object({ userID: z.string(), orgID: z.string() })),
  postOrgsOrgIDSecretsDelete: oc
    .route({
      method: 'POST',
      path: '/orgs/{orgID}/secrets/delete',
      tags: ['Secrets', 'Security and access endpoints'],
      summary: 'Delete secrets from an organization',
      deprecated: true,
      successStatus: 204,
      successDescription: 'Keys successfully patched',
    })
    .input(z.object({ orgID: z.string(), secrets: z.array(z.string()).exactOptional() })),
  deleteOrgsOrgIDSecretsSecretID: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{orgID}/secrets/{secretID}',
      tags: ['Secrets', 'Security and access endpoints'],
      summary: 'Delete a secret from an organization',
      successStatus: 204,
      successDescription: 'Keys successfully deleted',
    })
    .input(z.object({ orgID: z.string(), secretID: z.string() })),
  getResources: oc
    .route({
      method: 'GET',
      path: '/resources',
      tags: ['Resources', 'System information endpoints'],
      summary: 'List all known resources',
      successDescription: 'All resources targets',
    })
    .output(z.array(z.string())),
  getStacks: oc
    .route({
      method: 'GET',
      path: '/stacks',
      tags: ['Templates'],
      summary: 'List installed stacks',
      description:
        'Lists installed InfluxDB stacks.\n\nTo limit stacks in the response, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all installed stacks\nfor the organization.\n\n#### Related guides\n\n- [View InfluxDB stacks](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/).\n',
      successDescription: 'Success. The response body contains the list of stacks.',
    })
    .input(
      z.object({
        orgID: z.string(),
        name: z.string().exactOptional(),
        stackID: z.string().exactOptional(),
      }),
    )
    .output(z.object({ stacks: z.array(StackSchema).exactOptional() })),
  postStacks: oc
    .route({
      method: 'POST',
      path: '/stacks',
      tags: ['Templates'],
      summary: 'Create a stack',
      description:
        'Creates or initializes a stack.\n\nUse this endpoint to _manually_ initialize a new stack with the following\noptional information:\n\n  - Stack name\n  - Stack description\n  - URLs for template manifest files\n\nTo automatically create a stack when applying templates,\nuse the [/api/v2/templates/apply endpoint](#operation/ApplyTemplate).\n\n#### Required permissions\n\n- `write` permission for the organization\n\n#### Related guides\n\n- [Initialize an InfluxDB stack](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/init/).\n- [Use InfluxDB templates](https://docs.influxdata.com/influxdb/latest/influxdb-templates/use/#apply-templates-to-an-influxdb-instance).\n',
      successStatus: 201,
      successDescription: 'Success. Returns the newly created stack.',
    })
    .input(
      z.object({
        orgID: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        urls: z.array(z.string()).exactOptional(),
      }),
    )
    .output(StackSchema),
  getStacksStackId: oc
    .route({
      method: 'GET',
      path: '/stacks/{stack_id}',
      tags: ['Templates'],
      summary: 'Retrieve a stack',
      successDescription: 'Returns the stack.',
    })
    .input(z.object({ stack_id: z.string() }))
    .output(StackSchema),
  deleteStacksStackId: oc
    .route({
      method: 'DELETE',
      path: '/stacks/{stack_id}',
      tags: ['Templates'],
      summary: 'Delete a stack and associated resources',
      successStatus: 204,
      successDescription: 'The stack and its associated resources were deleted.',
    })
    .input(z.object({ stack_id: z.string(), orgID: z.string() })),
  patchStacksStackId: oc
    .route({
      method: 'PATCH',
      path: '/stacks/{stack_id}',
      tags: ['Templates'],
      summary: 'Update a stack',
      successDescription: 'Returns the updated stack.',
    })
    .input(
      z.object({
        stack_id: z.string(),
        name: z.string().nullable().exactOptional(),
        description: z.string().nullable().exactOptional(),
        templateURLs: z.array(z.string()).nullable().exactOptional(),
        additionalResources: z
          .array(
            z.object({
              resourceID: z.string(),
              kind: z.string(),
              templateMetaName: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(StackSchema),
  postStacksStackIdUninstall: oc
    .route({
      method: 'POST',
      path: '/stacks/{stack_id}/uninstall',
      tags: ['Templates'],
      summary: 'Uninstall a stack',
      successDescription: 'Returns the uninstalled stack.',
    })
    .input(z.object({ stack_id: z.string() }))
    .output(StackSchema),
  postTemplatesApply: oc
    .route({
      method: 'POST',
      path: '/templates/apply',
      tags: ['Templates'],
      summary: 'Apply or dry-run a template',
      description:
        "Applies a template to\ncreate or update a [stack](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/) of InfluxDB\n[resources](https://docs.influxdata.com/influxdb/latest/reference/cli/influx/export/all/#resources).\nThe response contains the diff of changes and the stack ID.\n\nUse this endpoint to install an InfluxDB template to an organization.\nProvide template URLs or template objects in your request.\nTo customize which template resources are installed, use the `actions`\nparameter.\n\nBy default, when you apply a template, InfluxDB installs the template to\ncreate and update stack resources and then generates a diff of the changes.\nIf you pass `dryRun: true` in the request body, InfluxDB validates the\ntemplate and generates the resource diff, but doesn’t make any\nchanges to your instance.\n\n#### Custom values for templates\n\n- Some templates may contain [environment references](https://docs.influxdata.com/influxdb/latest/influxdb-templates/create/#include-user-definable-resource-names) for custom metadata.\n  To provide custom values for environment references, pass the _`envRefs`_\n  property in the request body.\n  For more information and examples, see how to\n  [define environment references](https://docs.influxdata.com/influxdb/latest/influxdb-templates/use/#define-environment-references).\n\n- Some templates may contain queries that use\n  [secrets](https://docs.influxdata.com/influxdb/latest/security/secrets/).\n  To provide custom secret values, pass the _`secrets`_ property\n  in the request body.\n  Don't expose secret values in templates.\n  For more information, see [how to pass secrets when installing a template](https://docs.influxdata.com/influxdb/latest/influxdb-templates/use/#pass-secrets-when-installing-a-template).\n\n#### Required permissions\n\n- `write` permissions for resource types in the template.\n\n#### Rate limits (with InfluxDB Cloud)\n\n- Adjustable service quotas apply.\n  For more information, see [limits and adjustable quotas](https://docs.influxdata.com/influxdb/cloud/account-management/limits/).\n\n#### Related guides\n\n- [Use templates](https://docs.influxdata.com/influxdb/latest/influxdb-templates/use/)\n- [Stacks](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/)\n",
      successDescription:
        "Success.\nThe template dry run succeeded.\nThe response body contains a resource diff of changes that the\ntemplate would have made if installed.\nNo resources were created or updated.\nThe diff and summary won't contain IDs for resources\nthat didn't exist at the time of the dry run.\n",
    })
    .input(TemplateApplySchema)
    .output(TemplateSummarySchema),
  postTemplatesExport: oc
    .route({
      method: 'POST',
      path: '/templates/export',
      tags: ['Templates'],
      summary: 'Export a new template',
      successDescription:
        'The template was created successfully. Returns the newly created template.',
    })
    .input(z.xor([TemplateExportByIDSchema, TemplateExportByNameSchema]))
    .output(TemplateSchema),
  getTasksTaskIDRuns: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/runs',
      tags: ['Tasks'],
      summary: 'List runs for a task',
      description:
        'Retrieves a list of runs for a [task](https://docs.influxdata.com/influxdb/latest/process-data/).\n\nTo limit which task runs are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all task runs up to the default `limit`.\n',
      successDescription: 'Success. The response body contains the list of task runs.',
    })
    .input(
      z.object({
        taskID: z.string(),
        after: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        afterTime: z.iso.datetime({ offset: true }).exactOptional(),
        beforeTime: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(RunsSchema),
  postTasksTaskIDRuns: oc
    .route({
      method: 'POST',
      path: '/tasks/{taskID}/runs',
      tags: ['Data I/O endpoints', 'Tasks'],
      summary: 'Start a task run, overriding the schedule',
      description:
        'Schedules a task run to start immediately, ignoring scheduled runs.\n\nUse this endpoint to manually start a task run.\nScheduled runs will continue to run as scheduled.\nThis may result in concurrently running tasks.\n\nTo _retry_ a previous run (and avoid creating a new run),\nuse the [`POST /api/v2/tasks/{taskID}/runs/{runID}/retry` endpoint](#operation/PostTasksIDRunsIDRetry).\n',
      successStatus: 201,
      successDescription: 'Success. The run is scheduled to start.',
    })
    .input(
      z.object({
        taskID: z.string(),
        scheduledFor: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              "The time [RFC3339 date/time format](https://docs.influxdata.com/influxdb/latest/reference/glossary/#rfc3339-timestamp)\nused for the run's `now` option.\nDefault is the server _now_ time.\n",
          })
          .exactOptional(),
      }),
    )
    .output(RunSchema),
  getTasksTaskIDRunsRunID: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/runs/{runID}',
      tags: ['Tasks'],
      summary: 'Retrieve a run for a task.',
      description:
        'Retrieves a specific run for a [task](https://docs.influxdata.com/influxdb/latest/reference/glossary/#task).\n\nUse this endpoint to retrieve detail and logs for a specific task run.\n',
      successDescription: 'Success. The response body contains the task run.',
    })
    .input(z.object({ taskID: z.string(), runID: z.string() }))
    .output(RunSchema),
  deleteTasksTaskIDRunsRunID: oc
    .route({
      method: 'DELETE',
      path: '/tasks/{taskID}/runs/{runID}',
      tags: ['Tasks'],
      summary: 'Cancel a running task',
      description:
        "Cancels a running [task](https://docs.influxdata.com/influxdb/latest/reference/glossary/#task).\n\nUse this endpoint with InfluxDB OSS to cancel a running task.\n\n#### InfluxDB Cloud\n\n- Doesn't support this operation.\n",
      successStatus: 204,
      successDescription:
        "Success. The `DELETE` is accepted and the run will be cancelled.\n\n#### InfluxDB Cloud\n\n- Doesn't support this operation.\n- Doesn't return this status.\n",
    })
    .input(z.object({ taskID: z.string(), runID: z.string() })),
  postTasksTaskIDRunsRunIDRetry: oc
    .route({
      method: 'POST',
      path: '/tasks/{taskID}/runs/{runID}/retry',
      tags: ['Tasks'],
      summary: 'Retry a task run',
      description:
        'Queues a [task](https://docs.influxdata.com/influxdb/latest/reference/glossary/#task)  run to\nretry and returns the scheduled run.\n\nTo manually start a _new_ task run, use the\n[`POST /api/v2/tasks/{taskID}/runs` endpoint](#operation/PostTasksIDRuns).\n\n#### Limitations\n\n- The task must be _active_ (`status: "active"`).\n',
      successDescription: 'Success. The response body contains the queued run.',
    })
    .input(z.object({ taskID: z.string(), runID: z.string() }))
    .output(RunSchema),
  getTasksTaskIDLogs: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/logs',
      tags: ['Tasks'],
      summary: 'Retrieve all logs for a task',
      description:
        'Retrieves a list of all logs for a [task](https://docs.influxdata.com/influxdb/latest/reference/glossary/#task).\n\nWhen an InfluxDB task runs, a “run” record is created in the task’s history.\nLogs associated with each run provide relevant log messages, timestamps, and the exit status of the run attempt.\n\nUse this endpoint to retrieve only the log events for a task,\nwithout additional task metadata.\n',
      successDescription:
        'Success. The response body contains an `events` list with logs for the task.\nEach log event `message` contains detail about the event.\nIf a task run fails, InfluxDB logs an event with the reason for the failure.\n',
    })
    .input(z.object({ taskID: z.string() }))
    .output(LogsSchema),
  getTasksTaskIDRunsRunIDLogs: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/runs/{runID}/logs',
      tags: ['Tasks'],
      summary: 'Retrieve all logs for a run',
      description:
        'Retrieves all logs for a task run.\nA log is a list of run events with `runID`, `time`, and `message` properties.\n\nUse this endpoint to help analyze task performance and troubleshoot failed task runs.\n',
      successDescription:
        'Success. The response body contains an `events` list with logs for the task run.\nEach log event `message` contains detail about the event.\nIf a run fails, InfluxDB logs an event with the reason for the failure.\n',
    })
    .input(z.object({ taskID: z.string(), runID: z.string() }))
    .output(LogsSchema),
  getTasksTaskIDLabels: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/labels',
      tags: ['Tasks'],
      summary: 'List labels for a task',
      description:
        'Retrieves a list of all labels for a task.\n\nLabels may be used for grouping and filtering tasks.\n',
      successDescription: 'Success. The response body contains a list of all labels for the task.',
    })
    .input(z.object({ taskID: z.string() }))
    .output(LabelsResponseSchema),
  postTasksTaskIDLabels: oc
    .route({
      method: 'POST',
      path: '/tasks/{taskID}/labels',
      tags: ['Tasks'],
      summary: 'Add a label to a task',
      description:
        'Adds a label to a task.\n\nUse this endpoint to add a label that you can use to filter tasks in the InfluxDB UI.\n',
      successStatus: 201,
      successDescription: 'Success. The response body contains a list of all labels for the task.',
    })
    .input(
      z.object({
        taskID: z.string(),
        labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
      }),
    )
    .output(LabelResponseSchema),
  deleteTasksTaskIDLabelsLabelID: oc
    .route({
      method: 'DELETE',
      path: '/tasks/{taskID}/labels/{labelID}',
      tags: ['Tasks'],
      summary: 'Delete a label from a task',
      description: 'Deletes a label from a task.\n',
      successStatus: 204,
      successDescription: 'Success. The label is deleted.',
    })
    .input(z.object({ taskID: z.string(), labelID: z.string() })),
  getFlags: oc
    .route({
      method: 'GET',
      path: '/flags',
      tags: ['Config'],
      summary: 'Retrieve feature flags',
      description:
        'Retrieves the feature flag key-value pairs configured for the InfluxDB\ninstance.\n_Feature flags_ are configuration options used to develop and test\nexperimental InfluxDB features and are intended for internal use only.\n\nThis endpoint represents the first step in the following three-step process\nto configure feature flags:\n\n1. Use [token authentication](#section/Authentication/TokenAuthentication) or a [user session](#tag/Signin) with this endpoint to retrieve\n   feature flags and their values.\n2. Follow the instructions to [enable, disable, or override values for feature flags](https://docs.influxdata.com/influxdb/latest/reference/config-options/#feature-flags).\n3. **Optional**: To confirm that your change is applied, do one of the following:\n\n   - Send a request to this endpoint to retrieve the current feature flag values.\n   - Send a request to the [`GET /api/v2/config` endpoint](#operation/GetConfig) to retrieve the\n     current runtime server configuration.\n\n#### Related guides\n\n- [InfluxDB configuration options](https://docs.influxdata.com/influxdb/latest/reference/config-options/)\n',
      successDescription: 'Success. The response body contains feature flags.',
    })
    .output(FlagsSchema),
  getMe: oc
    .route({
      method: 'GET',
      path: '/me',
      tags: ['Users'],
      summary: 'Retrieve the currently authenticated user',
      successDescription: 'Success. The response body contains the currently authenticated user.',
    })
    .output(UserResponseSchema),
  putMePassword: oc
    .route({
      method: 'PUT',
      path: '/me/password',
      tags: ['Users'],
      summary: 'Update a password',
      description:
        'Updates the password for the signed-in [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user).\n\nThis endpoint represents the third step in the following three-step process to let a\nuser with a user session update their password:\n  1. Pass the user\'s [Basic authentication credentials](#section/Authentication/BasicAuthentication) to the `POST /api/v2/signin`\n     endpoint to create a user session and generate a session cookie.\n  2. From the response in the first step, extract the session cookie (`Set-Cookie`) header.\n  3. Pass the following in a request to the `PUT /api/v2/me/password` endpoint:\n     - The `Set-Cookie` header from the second step\n     - The `Authorization Basic` header with the user\'s _Basic authentication_ credentials\n     - `{"password": "NEW_PASSWORD"}` in the request body\n\n#### InfluxDB Cloud\n\n- Doesn\'t let you manage user passwords through the API.\n  Use the InfluxDB Cloud user interface (UI) to update your password.\n\n#### Related endpoints\n\n- [Signin](#tag/Signin)\n- [Signout](#tag/Signout)\n- [Users](#tag/Users)\n\n#### Related guides\n\n- [InfluxDB Cloud - Change your password](https://docs.influxdata.com/influxdb/cloud/account-management/change-password/)\n- [InfluxDB OSS - Change your password](https://docs.influxdata.com/influxdb/latest/users/change-password/)\n',
      successStatus: 204,
      successDescription: 'Success. The password is updated.',
    })
    .input(PasswordResetBodySchema),
  getTasksTaskIDMembers: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/members',
      tags: ['Tasks'],
      summary: 'List all task members',
      description:
        "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nLists all users that have the `member` role for the specified [task](https://docs.influxdata.com/influxdb/latest/reference/glossary/#task).\n",
      deprecated: true,
      successDescription:
        'Success. The response body contains a list of `users` that have\nthe `member` role for a task.\n',
    })
    .input(z.object({ taskID: z.string() }))
    .output(ResourceMembersSchema),
  postTasksTaskIDMembers: oc
    .route({
      method: 'POST',
      path: '/tasks/{taskID}/members',
      tags: ['Tasks'],
      summary: 'Add a member to a task',
      description:
        "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nAdds a user to members of a task and returns the member.\n",
      deprecated: true,
      successStatus: 201,
      successDescription: 'Created. The user is added to task members.',
    })
    .input(
      z.object({
        taskID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceMemberSchema),
  deleteTasksTaskIDMembersUserID: oc
    .route({
      method: 'DELETE',
      path: '/tasks/{taskID}/members/{userID}',
      tags: ['Tasks'],
      summary: 'Remove a member from a task',
      description:
        "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nRemoves a member from a [task](https://docs.influxdata.com/influxdb/latest/reference/glossary/#task).\n",
      deprecated: true,
      successStatus: 204,
      successDescription: 'Member removed',
    })
    .input(z.object({ userID: z.string(), taskID: z.string() })),
  getTasksTaskIDOwners: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}/owners',
      tags: ['Tasks'],
      summary: 'List all owners of a task',
      description:
        "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nRetrieves all users that have owner permission for a task.\n",
      deprecated: true,
      successDescription:
        'Success.\nThe response contains a list of `users` that have the `owner` role for the task.\n\nIf the task has no owners, the response contains an empty `users` array.\n',
    })
    .input(z.object({ taskID: z.string() }))
    .output(ResourceOwnersSchema),
  postTasksTaskIDOwners: oc
    .route({
      method: 'POST',
      path: '/tasks/{taskID}/owners',
      tags: ['Tasks'],
      summary: 'Add an owner for a task',
      description:
        "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nAssigns a task `owner` role to a user.\n\nUse this endpoint to create a _resource owner_ for the task.\nA _resource owner_ is a user with `role: owner` for a specific resource.\n",
      deprecated: true,
      successStatus: 201,
      successDescription:
        'Created. The task `owner` role is assigned to the user.\nThe response body contains the resource owner with\nrole and user detail.\n',
    })
    .input(
      z.object({
        taskID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceOwnerSchema),
  deleteTasksTaskIDOwnersUserID: oc
    .route({
      method: 'DELETE',
      path: '/tasks/{taskID}/owners/{userID}',
      tags: ['Tasks'],
      summary: 'Remove an owner from a task',
      description:
        "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n",
      deprecated: true,
      successStatus: 204,
      successDescription: 'Owner removed',
    })
    .input(z.object({ userID: z.string(), taskID: z.string() })),
  postUsersUserIDPassword: oc
    .route({
      method: 'POST',
      path: '/users/{userID}/password',
      tags: ['Security and access endpoints', 'Users'],
      summary: 'Update a password',
      description:
        "Updates a user password.\n\n#### InfluxDB Cloud\n\n- Doesn't allow you to manage user passwords through the API.\n  Use the InfluxDB Cloud user interface (UI) to update a password.\n\n#### Related guides\n\n- [InfluxDB Cloud - Change your password](https://docs.influxdata.com/influxdb/cloud/account-management/change-password/)\n- [InfluxDB OSS - Change your password](https://docs.influxdata.com/influxdb/latest/users/change-password/)\n",
      successStatus: 204,
      successDescription: 'Success. The password is updated.',
    })
    .input(z.object({ userID: z.string(), password: z.string() })),
  putUsersUserIDPassword: oc
    .route({
      method: 'PUT',
      path: '/users/{userID}/password',
      tags: ['Security and access endpoints', 'Users'],
      summary: 'Update a password',
      description:
        "Updates a user password.\n\nUse this endpoint to let a user authenticate with\n[Basic authentication credentials](#section/Authentication/BasicAuthentication)\nand set a new password.\n\n#### InfluxDB Cloud\n\n- Doesn't allow you to manage user passwords through the API.\n  Use the InfluxDB Cloud user interface (UI) to update a password.\n\n#### Related guides\n\n- [InfluxDB Cloud - Change your password](https://docs.influxdata.com/influxdb/cloud/account-management/change-password/)\n- [InfluxDB OSS - Change your password](https://docs.influxdata.com/influxdb/latest/users/change-password/)\n",
      successStatus: 204,
      successDescription: 'Success. The password is updated.',
    })
    .input(z.object({ userID: z.string(), password: z.string() })),
  getChecks: oc
    .route({
      method: 'GET',
      path: '/checks',
      tags: ['Checks'],
      summary: 'List all checks',
      successDescription: 'A list of checks',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        orgID: z.string(),
      }),
    )
    .output(ChecksSchema),
  postChecks: oc
    .route({
      method: 'POST',
      path: '/checks',
      tags: ['Checks'],
      summary: 'Add new check',
      successStatus: 201,
      successDescription: 'Check created',
    })
    .input(PostCheckSchema)
    .output(CheckSchema),
  getChecksCheckID: oc
    .route({
      method: 'GET',
      path: '/checks/{checkID}',
      tags: ['Checks'],
      summary: 'Retrieve a check',
      successDescription: 'The check requested',
    })
    .input(z.object({ checkID: z.string() }))
    .output(CheckSchema),
  putChecksCheckID: oc
    .route({
      method: 'PUT',
      path: '/checks/{checkID}',
      tags: ['Checks'],
      summary: 'Update a check',
      successDescription: 'An updated check',
    })
    .input(z.object({ checkID: z.string() }))
    .output(CheckSchema),
  deleteChecksCheckID: oc
    .route({
      method: 'DELETE',
      path: '/checks/{checkID}',
      tags: ['Checks'],
      summary: 'Delete a check',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(z.object({ checkID: z.string() })),
  patchChecksCheckID: oc
    .route({
      method: 'PATCH',
      path: '/checks/{checkID}',
      tags: ['Checks'],
      summary: 'Update a check',
      successDescription: 'An updated check',
    })
    .input(
      z.object({
        checkID: z.string(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        status: z.enum(['active', 'inactive']).exactOptional(),
      }),
    )
    .output(CheckSchema),
  getChecksCheckIDLabels: oc
    .route({
      method: 'GET',
      path: '/checks/{checkID}/labels',
      tags: ['Checks'],
      summary: 'List all labels for a check',
      successDescription: 'A list of all labels for a check',
    })
    .input(z.object({ checkID: z.string() }))
    .output(LabelsResponseSchema),
  postChecksCheckIDLabels: oc
    .route({
      method: 'POST',
      path: '/checks/{checkID}/labels',
      tags: ['Checks'],
      summary: 'Add a label to a check',
      successStatus: 201,
      successDescription: 'The label was added to the check',
    })
    .input(
      z.object({
        checkID: z.string(),
        labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
      }),
    )
    .output(LabelResponseSchema),
  deleteChecksCheckIDLabelsLabelID: oc
    .route({
      method: 'DELETE',
      path: '/checks/{checkID}/labels/{labelID}',
      tags: ['Checks'],
      summary: 'Delete label from a check',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(z.object({ checkID: z.string(), labelID: z.string() })),
  getNotificationRules: oc
    .route({
      method: 'GET',
      path: '/notificationRules',
      tags: ['NotificationRules'],
      summary: 'List all notification rules',
      successDescription: 'A list of notification rules',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        orgID: z.string(),
        checkID: z.string().exactOptional(),
        tag: z
          .string()
          .regex(/^[a-zA-Z0-9_]+:[a-zA-Z0-9_]+$/)
          .meta({ examples: ['env:prod'] })
          .exactOptional(),
      }),
    )
    .output(NotificationRulesSchema),
  postNotificationRules: oc
    .route({
      method: 'POST',
      path: '/notificationRules',
      tags: ['NotificationRules'],
      summary: 'Add a notification rule',
      successStatus: 201,
      successDescription: 'Notification rule created',
    })
    .input(PostNotificationRuleSchema)
    .output(NotificationRuleSchema),
  getChecksCheckIDQuery: oc
    .route({
      method: 'GET',
      path: '/checks/{checkID}/query',
      tags: ['Checks'],
      summary: 'Retrieve a check query',
      successDescription: 'The check query requested',
    })
    .input(z.object({ checkID: z.string() }))
    .output(FluxResponseSchema),
  getNotificationRulesRuleID: oc
    .route({
      method: 'GET',
      path: '/notificationRules/{ruleID}',
      tags: ['NotificationRules'],
      summary: 'Retrieve a notification rule',
      successDescription: 'The notification rule requested',
    })
    .input(z.object({ ruleID: z.string() }))
    .output(NotificationRuleSchema),
  putNotificationRulesRuleID: oc
    .route({
      method: 'PUT',
      path: '/notificationRules/{ruleID}',
      tags: ['NotificationRules'],
      summary: 'Update a notification rule',
      successDescription: 'An updated notification rule',
    })
    .input(z.object({ ruleID: z.string() }))
    .output(NotificationRuleSchema),
  deleteNotificationRulesRuleID: oc
    .route({
      method: 'DELETE',
      path: '/notificationRules/{ruleID}',
      tags: ['NotificationRules'],
      summary: 'Delete a notification rule',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(z.object({ ruleID: z.string() })),
  patchNotificationRulesRuleID: oc
    .route({
      method: 'PATCH',
      path: '/notificationRules/{ruleID}',
      tags: ['NotificationRules'],
      summary: 'Update a notification rule',
      successDescription: 'An updated notification rule',
    })
    .input(
      z.object({
        ruleID: z.string(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        status: z.enum(['active', 'inactive']).exactOptional(),
      }),
    )
    .output(NotificationRuleSchema),
  getNotificationRulesRuleIDLabels: oc
    .route({
      method: 'GET',
      path: '/notificationRules/{ruleID}/labels',
      tags: ['NotificationRules'],
      summary: 'List all labels for a notification rule',
      successDescription: 'A list of all labels for a notification rule',
    })
    .input(z.object({ ruleID: z.string() }))
    .output(LabelsResponseSchema),
  postNotificationRulesRuleIDLabels: oc
    .route({
      method: 'POST',
      path: '/notificationRules/{ruleID}/labels',
      tags: ['NotificationRules'],
      summary: 'Add a label to a notification rule',
      successStatus: 201,
      successDescription: 'The label was added to the notification rule',
    })
    .input(
      z.object({
        ruleID: z.string(),
        labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
      }),
    )
    .output(LabelResponseSchema),
  deleteNotificationRulesRuleIDLabelsLabelID: oc
    .route({
      method: 'DELETE',
      path: '/notificationRules/{ruleID}/labels/{labelID}',
      tags: ['NotificationRules'],
      summary: 'Delete label from a notification rule',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(z.object({ ruleID: z.string(), labelID: z.string() })),
  getNotificationRulesRuleIDQuery: oc
    .route({
      method: 'GET',
      path: '/notificationRules/{ruleID}/query',
      tags: ['Rules'],
      summary: 'Retrieve a notification rule query',
      successDescription: 'The notification rule query requested',
    })
    .input(z.object({ ruleID: z.string() }))
    .output(FluxResponseSchema),
  getNotificationEndpoints: oc
    .route({
      method: 'GET',
      path: '/notificationEndpoints',
      tags: ['NotificationEndpoints'],
      summary: 'List all notification endpoints',
      successDescription: 'A list of notification endpoints',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        orgID: z.string(),
      }),
    )
    .output(NotificationEndpointsSchema),
  postNotificationEndpoints: oc
    .route({
      method: 'POST',
      path: '/notificationEndpoints',
      tags: ['NotificationEndpoints'],
      summary: 'Add a notification endpoint',
      successStatus: 201,
      successDescription: 'Notification endpoint created',
    })
    .input(PostNotificationEndpointSchema)
    .output(NotificationEndpointSchema),
  getNotificationEndpointsEndpointID: oc
    .route({
      method: 'GET',
      path: '/notificationEndpoints/{endpointID}',
      tags: ['NotificationEndpoints'],
      summary: 'Retrieve a notification endpoint',
      successDescription: 'The notification endpoint requested',
    })
    .input(z.object({ endpointID: z.string() }))
    .output(NotificationEndpointSchema),
  putNotificationEndpointsEndpointID: oc
    .route({
      method: 'PUT',
      path: '/notificationEndpoints/{endpointID}',
      tags: ['NotificationEndpoints'],
      summary: 'Update a notification endpoint',
      successDescription: 'An updated notification endpoint',
    })
    .input(z.object({ endpointID: z.string() }))
    .output(NotificationEndpointSchema),
  deleteNotificationEndpointsEndpointID: oc
    .route({
      method: 'DELETE',
      path: '/notificationEndpoints/{endpointID}',
      tags: ['NotificationEndpoints'],
      summary: 'Delete a notification endpoint',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(z.object({ endpointID: z.string() })),
  patchNotificationEndpointsEndpointID: oc
    .route({
      method: 'PATCH',
      path: '/notificationEndpoints/{endpointID}',
      tags: ['NotificationEndpoints'],
      summary: 'Update a notification endpoint',
      successDescription: 'An updated notification endpoint',
    })
    .input(
      z.object({
        endpointID: z.string(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        status: z.enum(['active', 'inactive']).exactOptional(),
      }),
    )
    .output(NotificationEndpointSchema),
  getNotificationEndpointsEndpointIDLabels: oc
    .route({
      method: 'GET',
      path: '/notificationEndpoints/{endpointID}/labels',
      tags: ['NotificationEndpoints'],
      summary: 'List all labels for a notification endpoint',
      successDescription: 'A list of all labels for a notification endpoint',
    })
    .input(z.object({ endpointID: z.string() }))
    .output(LabelsResponseSchema),
  postNotificationEndpointsEndpointIDLabels: oc
    .route({
      method: 'POST',
      path: '/notificationEndpoints/{endpointID}/labels',
      tags: ['NotificationEndpoints'],
      summary: 'Add a label to a notification endpoint',
      successStatus: 201,
      successDescription: 'The label was added to the notification endpoint',
    })
    .input(
      z.object({
        endpointID: z.string(),
        labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
      }),
    )
    .output(LabelResponseSchema),
  deleteNotificationEndpointsEndpointIDLabelsLabelID: oc
    .route({
      method: 'DELETE',
      path: '/notificationEndpoints/{endpointID}/labels/{labelID}',
      tags: ['NotificationEndpoints'],
      summary: 'Delete a label from a notification endpoint',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(z.object({ endpointID: z.string(), labelID: z.string() })),
  getAuthorizations: oc
    .route({
      method: 'GET',
      path: '/authorizations',
      tags: ['Authorizations (API tokens)', 'Security and access endpoints'],
      summary: 'List authorizations',
      description:
        "Lists authorizations.\n\nTo limit which authorizations are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all authorizations.\n\n#### InfluxDB Cloud\n\n- InfluxDB Cloud doesn't expose [API token](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token)\n  values in `GET /api/v2/authorizations` responses;\n  returns `token: redacted` for all authorizations.\n\n#### Required permissions\n\nTo retrieve an authorization, the request must use an API token that has the\nfollowing permissions:\n\n- `read-authorizations`\n- `read-user` for the user that the authorization is scoped to\n\n#### Related guides\n\n- [View tokens](https://docs.influxdata.com/influxdb/latest/security/tokens/view-tokens/)\n",
      successDescription:
        'Success. The response body contains a list of authorizations.\n\nIf the response body is missing authorizations that you expect, check that the API\ntoken used in the request has `read-user` permission for the users (`userID` property value)\nin those authorizations.\n\n#### InfluxDB OSS\n\n- **Warning**: The response body contains authorizations with their\n  [API token](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token) values in clear text.\n- If the request uses an  _[operator token](https://docs.influxdata.com/influxdb/latest/security/tokens/#operator-token)_,\n  InfluxDB OSS returns authorizations for all organizations in the instance.\n',
    })
    .input(
      z.object({
        userID: z.string().exactOptional(),
        user: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        org: z.string().exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(AuthorizationsSchema),
  postAuthorizations: oc
    .route({
      method: 'POST',
      path: '/authorizations',
      tags: ['Authorizations (API tokens)', 'Security and access endpoints'],
      summary: 'Create an authorization',
      description:
        "Creates an authorization and returns the authorization with the\ngenerated API [token](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token).\n\nUse this endpoint to create an authorization, which generates an API token\nwith permissions to `read` or `write` to a specific resource or `type` of resource.\nThe API token is the authorization's `token` property value.\n\nTo follow best practices for secure API token generation and retrieval,\nInfluxDB enforces access restrictions on API tokens.\n\n  - InfluxDB allows access to the API token value immediately after the authorization is created.\n  - You can’t change access (read/write) permissions for an API token after it’s created.\n  - Tokens stop working when the user who created the token is deleted.\n\nWe recommend the following for managing your tokens:\n\n  - Create a generic user to create and manage tokens for writing data.\n  - Store your tokens in a secure password vault for future access.\n\n#### Required permissions\n\n- `write-authorizations`\n- `write-user` for the user that the authorization is scoped to\n\n#### Related guides\n\n- [Create a token](https://docs.influxdata.com/influxdb/latest/security/tokens/create-token/)\n",
      successStatus: 201,
      successDescription:
        'Success. The authorization is created. The response body contains the\nauthorization.\n',
    })
    .input(AuthorizationPostRequestSchema)
    .output(AuthorizationSchema),
  getAuthorizationsAuthID: oc
    .route({
      method: 'GET',
      path: '/authorizations/{authID}',
      tags: ['Authorizations (API tokens)', 'Security and access endpoints'],
      summary: 'Retrieve an authorization',
      description:
        "Retrieves an authorization.\n\nUse this endpoint to retrieve information about an API token, including\nthe token's permissions and the user that the token is scoped to.\n\n#### InfluxDB OSS\n\n- InfluxDB OSS returns\n  [API token](https://docs.influxdata.com/influxdb/latest/reference/glossary/#token) values in authorizations.\n- If the request uses an _[operator token](https://docs.influxdata.com/influxdb/latest/security/tokens/#operator-token)_,\n  InfluxDB OSS returns authorizations for all organizations in the instance.\n\n#### Related guides\n\n- [View tokens](https://docs.influxdata.com/influxdb/latest/security/tokens/view-tokens/)\n",
      successDescription: 'Success. The response body contains the authorization.',
    })
    .input(z.object({ authID: z.string() }))
    .output(AuthorizationSchema),
  deleteAuthorizationsAuthID: oc
    .route({
      method: 'DELETE',
      path: '/authorizations/{authID}',
      tags: ['Authorizations (API tokens)', 'Security and access endpoints'],
      summary: 'Delete an authorization',
      description:
        "Deletes an authorization.\n\nUse the endpoint to delete an API token.\n\nIf you want to disable an API token instead of delete it,\n[update the authorization's status to `inactive`](#operation/PatchAuthorizationsID).\n",
      successStatus: 204,
      successDescription: 'Success. The authorization is deleted.',
    })
    .input(z.object({ authID: z.string() })),
  patchAuthorizationsAuthID: oc
    .route({
      method: 'PATCH',
      path: '/authorizations/{authID}',
      tags: ['Authorizations (API tokens)', 'Security and access endpoints'],
      summary: 'Update an API token to be active or inactive',
      description:
        "Updates an authorization.\n\nUse this endpoint to set an API token's status to be _active_ or _inactive_.\nInfluxDB rejects requests that use inactive API tokens.\n",
      successDescription: 'Success. The response body contains the updated authorization.',
    })
    .input(
      z.object({
        authID: z.string(),
        status: z
          .enum(['active', 'inactive'])
          .default('active')
          .meta({
            description:
              'Status of the token. If `inactive`, InfluxDB rejects requests that use the token.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the token.' })
          .exactOptional(),
      }),
    )
    .output(AuthorizationSchema),
  getDebugPprofAll: oc
    .route({
      method: 'GET',
      path: '/debug/pprof/all',
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve all runtime profiles',
      description:
        'Collects samples and returns reports for the following [Go runtime profiles](https://pkg.go.dev/runtime/pprof):\n\n- **allocs**: All past memory allocations\n- **block**: Stack traces that led to blocking on synchronization primitives\n- **cpu**: (Optional) Program counters sampled from the executing stack.\n  Include by passing the `cpu` query parameter with a [duration](https://docs.influxdata.com/influxdb/latest/reference/glossary/#duration) value.\n  Equivalent to the report from [`GET /debug/pprof/profile?seconds=NUMBER_OF_SECONDS`](#operation/GetDebugPprofProfile).\n- **goroutine**: All current goroutines\n- **heap**: Memory allocations for live objects\n- **mutex**: Holders of contended mutexes\n- **threadcreate**: Stack traces that led to the creation of new OS threads\n',
      successDescription: '[Go runtime profile](https://pkg.go.dev/runtime/pprof) reports.\n',
    })
    .input(
      z.object({
        cpu: z.iso
          .duration()
          .meta({
            externalDocs: {
              description: 'InfluxDB duration',
              url: 'https://docs.influxdata.com/influxdb/latest/reference/glossary/#duration',
            },
          })
          .exactOptional(),
      }),
    ),
  getDebugPprofAllocs: oc
    .route({
      method: 'GET',
      path: '/debug/pprof/allocs',
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the memory allocations runtime profile',
      description:
        'Returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof) report of\nall past memory allocations.\n**allocs** is the same as the **heap** profile,\nbut changes the default [pprof](https://pkg.go.dev/runtime/pprof)\ndisplay to __-alloc_space__,\nthe total number of bytes allocated since the program began (including garbage-collected bytes).\n',
      successDescription:
        '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report compatible\nwith [pprof](https://github.com/google/pprof) analysis and visualization tools.\nIf debug is enabled (`?debug=1`), response body contains a human-readable profile.\n',
    })
    .input(
      z.object({
        debug: z.coerce
          .bigint()
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .exactOptional(),
        seconds: z.string().exactOptional(),
      }),
    ),
  getDebugPprofBlock: oc
    .route({
      method: 'GET',
      path: '/debug/pprof/block',
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the block runtime profile',
      description:
        'Collects samples and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof)\nreport of stack traces that led to blocking on synchronization primitives.\n',
      successDescription:
        '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report compatible\nwith [pprof](https://github.com/google/pprof) analysis and visualization tools.\nIf debug is enabled (`?debug=1`), response body contains a human-readable profile.\n',
    })
    .input(
      z.object({
        debug: z.coerce
          .bigint()
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .exactOptional(),
        seconds: z.string().exactOptional(),
      }),
    ),
  getDebugPprofCmdline: oc.route({
    method: 'GET',
    path: '/debug/pprof/cmdline',
    tags: ['Debug', 'System information endpoints'],
    summary: 'Retrieve the command line invocation',
    description: 'Returns the command line that invoked InfluxDB.\n',
    successDescription: 'Command line invocation.',
  }),
  getDebugPprofGoroutine: oc
    .route({
      method: 'GET',
      path: '/debug/pprof/goroutine',
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the goroutines runtime profile',
      description:
        'Collects statistics and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof)\nreport of all current goroutines.\n',
      successDescription:
        '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report compatible\nwith [pprof](https://github.com/google/pprof) analysis and visualization tools.\nIf debug is enabled (`?debug=1`), response body contains a human-readable profile.\n',
    })
    .input(
      z.object({
        debug: z.coerce
          .bigint()
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .exactOptional(),
        seconds: z.string().exactOptional(),
      }),
    ),
  getDebugPprofHeap: oc
    .route({
      method: 'GET',
      path: '/debug/pprof/heap',
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the heap runtime profile',
      description:
        'Collects statistics and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof)\nreport of memory allocations for live objects.\n\nTo run **garbage collection** before sampling,\npass the `gc` query parameter with a value of `1`.\n',
      successDescription:
        '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report compatible\nwith [pprof](https://github.com/google/pprof) analysis and visualization tools.\nIf debug is enabled (`?debug=1`), response body contains a human-readable profile.\n',
    })
    .input(
      z.object({
        debug: z.coerce
          .bigint()
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .exactOptional(),
        seconds: z.string().exactOptional(),
        gc: z.coerce
          .bigint()
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .exactOptional(),
      }),
    ),
  getDebugPprofMutex: oc
    .route({
      method: 'GET',
      path: '/debug/pprof/mutex',
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the mutual exclusion (mutex) runtime profile',
      description:
        'Collects statistics and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof) report of\nlock contentions.\nThe profile contains stack traces of holders of contended mutual exclusions (mutexes).\n',
      successDescription:
        '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report compatible\nwith [pprof](https://github.com/google/pprof) analysis and visualization tools.\nIf debug is enabled (`?debug=1`), response body contains a human-readable profile.\n',
    })
    .input(
      z.object({
        debug: z.coerce
          .bigint()
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .exactOptional(),
        seconds: z.string().exactOptional(),
      }),
    ),
  getDebugPprofProfile: oc
    .route({
      method: 'GET',
      path: '/debug/pprof/profile',
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the CPU runtime profile',
      description:
        'Collects statistics and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof)\nreport of program counters on the executing stack.\n',
      successDescription:
        '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report compatible\nwith [pprof](https://github.com/google/pprof) analysis and visualization tools.\n',
    })
    .input(z.object({ seconds: z.string().exactOptional() })),
  getDebugPprofThreadcreate: oc
    .route({
      method: 'GET',
      path: '/debug/pprof/threadcreate',
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the threadcreate runtime profile',
      description:
        'Collects statistics and returns a [Go runtime profile](https://pkg.go.dev/runtime/pprof)\nreport of stack traces that led to the creation of new OS threads.\n',
      successDescription:
        '[Go runtime profile](https://pkg.go.dev/runtime/pprof) report compatible\nwith [pprof](https://github.com/google/pprof) analysis and visualization tools.\nIf debug is enabled (`?debug=1`), response body contains a human-readable profile.\n',
    })
    .input(
      z.object({
        debug: z.coerce
          .bigint()
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .exactOptional(),
        seconds: z.string().exactOptional(),
      }),
    ),
  getDebugPprofTrace: oc
    .route({
      method: 'GET',
      path: '/debug/pprof/trace',
      tags: ['Debug', 'System information endpoints'],
      summary: 'Retrieve the runtime execution trace',
      description:
        'Collects profile data and returns trace execution events for the current program.\n',
      successDescription:
        '[Trace file](https://pkg.go.dev/runtime/trace) compatible\nwith the [Golang `trace` command](https://pkg.go.dev/cmd/trace).\n',
    })
    .input(z.object({ seconds: z.string().exactOptional() })),
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      tags: ['Health', 'System information endpoints'],
      summary: 'Retrieve the health of the instance',
      description:
        "Returns the health of the instance.\n\n`--health-auth-mode` and `--hardening-enabled` reduce the response body\nfor callers without operator permissions.\nThose callers don't receive check messages, measure groups, `version`,\nor `commit`.\nThe status code never changes.\n",
      successDescription:
        'The instance is healthy.\nThe response body contains the health check items and status.\n',
    })
    .output(HealthCheckSchema),
  getMetrics: oc.route({
    method: 'GET',
    path: '/metrics',
    tags: ['Metrics', 'System information endpoints'],
    summary: 'Retrieve workload performance metrics',
    description:
      'Returns metrics about the workload performance of an InfluxDB instance.\n\nUse this endpoint to get performance, resource, and usage metrics.\n\n#### Related guides\n\n- For the list of metrics categories, see [InfluxDB OSS metrics](https://docs.influxdata.com/influxdb/latest/reference/internals/metrics/).\n- Learn how to use InfluxDB to [scrape Prometheus metrics](https://docs.influxdata.com/influxdb/latest/write-data/developer-tools/scrape-prometheus-metrics/).\n- Learn how InfluxDB [parses the Prometheus exposition format](https://docs.influxdata.com/influxdb/latest/reference/prometheus-metrics/).\n',
    successDescription:
      'Success. The response body contains metrics in\n[Prometheus plain-text exposition format](https://prometheus.io/docs/instrumenting/exposition_formats)\nMetrics contain a name, an optional set of key-value pairs, and a value.\n\nThe following descriptors precede each metric:\n\n- `HELP`: description of the metric\n- `TYPE`: [Prometheus metric type](https://prometheus.io/docs/concepts/metric_types/) (`counter`, `gauge`, `histogram`, or `summary`)\n',
  }),
  getReady: oc
    .route({
      method: 'GET',
      path: '/ready',
      tags: ['Ready', 'System information endpoints'],
      summary: 'Get the readiness of an instance at startup',
      description:
        'Returns the readiness of the instance.\n\n`--health-auth-mode` and `--hardening-enabled` can withhold `checks`\nfrom callers without operator permissions.\nThey never change the status code.\n',
      successDescription: 'The instance is ready',
    })
    .output(ReadySchema),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Security and access endpoints', 'Users'],
      summary: 'List users',
      description:
        'Lists [users](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user).\nDefault limit is `20`.\n\nTo limit which users are returned, pass query parameters in your request.\n\n#### Required permissions for InfluxDB OSS\n\n| Action | Permission required | Restriction |\n|:-------|:--------------------|:------------|\n| List all users | _[Operator token](https://docs.influxdata.com/influxdb/latest/security/tokens/#operator-token)_  | |\n| List a specific user | `read-users` or `read-user USER_ID` | |\n\n*`USER_ID`* is the ID of the user that you want to retrieve.\n\n#### Related guides\n\n- [View users](https://docs.influxdata.com/influxdb/latest/users/view-users/).\n',
      successDescription: 'Success. The response contains a list of `users`.',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        after: z.string().exactOptional(),
        name: z.string().exactOptional(),
        id: z.string().exactOptional(),
      }),
    )
    .output(UsersSchema),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['Users'],
      summary: 'Create a user',
      description:
        'Creates a [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) that can access InfluxDB.\nReturns the user.\n\nUse this endpoint to create a user that can sign in to start a user session\nthrough one of the following interfaces:\n\n  - InfluxDB UI\n  - `/api/v2/signin` InfluxDB API endpoint\n  - InfluxDB CLI\n\nThis endpoint represents the first two steps in a four-step process to allow a user\nto authenticate with a username and password, and then access data in an organization:\n\n  1. Create a user: send a `POST` request to `POST /api/v2/users`. The `name` property is required.\n  2. Extract the user ID (`id` property) value from the API response for _step 1_.\n  3. Create an authorization (and API token) for the user: send a `POST` request to [`POST /api/v2/authorizations`](#operation/PostAuthorizations), passing the user ID (`id`) from _step 2_.\n  4. Create a password for the user: send a `POST` request to [`POST /api/v2/users/USER_ID/password`](#operation/PostUsersIDPassword), passing the user ID from _step 2_.\n\n#### Required permissions\n\n| Action | Permission required | Restriction |\n|:-------|:--------------------|:------------|\n| Create a user | _[Operator token](https://docs.influxdata.com/influxdb/latest/security/tokens/#operator-token)_  | |\n\n#### Related guides\n\n- [Create a user](https://docs.influxdata.com/influxdb/latest/users/create-user/)\n- [Create an API token scoped to a user](https://docs.influxdata.com/influxdb/latest/security/tokens/create-token/#create-a-token-scoped-to-a-user)\n',
      successStatus: 201,
      successDescription: 'Success.\nThe response body contains the user.\n',
    })
    .input(UserSchema)
    .output(UserResponseSchema),
  getUsersUserID: oc
    .route({
      method: 'GET',
      path: '/users/{userID}',
      tags: ['Security and access endpoints', 'Users'],
      summary: 'Retrieve a user',
      description:
        'Retrieves a [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user).\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/latest/organizations/users/)\n',
      successDescription: 'Success. The response body contains the user.',
    })
    .input(z.object({ userID: z.string() }))
    .output(UserResponseSchema),
  deleteUsersUserID: oc
    .route({
      method: 'DELETE',
      path: '/users/{userID}',
      tags: ['Users'],
      summary: 'Delete a user',
      description:
        'Deletes a [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user).\n\n#### Required permissions\n\n| Action      | Permission required |\n|:------------|:-----------------------------------------------|\n| Delete a user | `write-users` or `write-user USER_ID` |\n\n*`USER_ID`* is the ID of the user that you want to delete.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/latest/organizations/users/)\n',
      successStatus: 204,
      successDescription: 'Success. The user is deleted.',
    })
    .input(z.object({ userID: z.string() })),
  patchUsersUserID: oc
    .route({
      method: 'PATCH',
      path: '/users/{userID}',
      tags: ['Users'],
      summary: 'Update a user',
      description:
        'Updates a [user](https://docs.influxdata.com/influxdb/latest/reference/glossary/#user) and returns the user.\n\n#### Required permissions\n\n| Action      | Permission required |\n|:------------|:-----------------------------------------------|\n| Update a user | `write-users` or `write-user USER_ID` |\n\n*`USER_ID`* is the ID of the user that you want to update.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/latest/organizations/users/)\n',
      successDescription: 'Success.\nThe response body contains the user.\n',
    })
    .input(
      z.object({
        userID: z.string(),
        id: z.string().meta({ description: 'The user ID.', readOnly: true }).exactOptional(),
        name: z.string().meta({ description: 'The user name.' }),
        status: z
          .enum(['active', 'inactive'])
          .default('active')
          .meta({ description: 'If `inactive`, the user is inactive.\nDefault is `active`.\n' })
          .exactOptional(),
      }),
    )
    .output(UserResponseSchema),
  getSetup: oc
    .route({
      method: 'GET',
      path: '/setup',
      tags: ['Setup'],
      summary: 'Check if database has default user, org, bucket',
      description: 'Returns `true` if no default user, organization, or bucket has been created.',
      successDescription: 'allowed true or false',
    })
    .output(IsOnboardingSchema),
  postSetup: oc
    .route({
      method: 'POST',
      path: '/setup',
      tags: ['Setup'],
      summary: 'Set up initial user, org and bucket',
      description: 'Post an onboarding request to set up initial user, org and bucket.',
      successStatus: 201,
      successDescription: 'Created default user, bucket, org',
    })
    .input(OnboardingRequestSchema)
    .output(OnboardingResponseSchema),
  getVariables: oc
    .route({
      method: 'GET',
      path: '/variables',
      tags: ['Variables'],
      summary: 'List all variables',
      successDescription: 'A list of variables for an organization',
    })
    .input(z.object({ org: z.string().exactOptional(), orgID: z.string().exactOptional() }))
    .output(VariablesSchema),
  postVariables: oc
    .route({
      method: 'POST',
      path: '/variables',
      tags: ['Variables'],
      summary: 'Create a variable',
      successStatus: 201,
      successDescription: 'Variable created',
    })
    .input(VariableSchema)
    .output(VariableSchema),
  getVariablesVariableID: oc
    .route({
      method: 'GET',
      path: '/variables/{variableID}',
      tags: ['Variables'],
      summary: 'Retrieve a variable',
      successDescription: 'Variable found',
    })
    .input(z.object({ variableID: z.string() }))
    .output(VariableSchema),
  putVariablesVariableID: oc
    .route({
      method: 'PUT',
      path: '/variables/{variableID}',
      tags: ['Variables'],
      summary: 'Replace a variable',
      successDescription: 'Variable updated',
    })
    .input(
      z.object({
        variableID: z.string(),
        links: z
          .object({
            self: z.url().exactOptional(),
            org: z.url().exactOptional(),
            labels: z.url().exactOptional(),
          })
          .meta({ readOnly: true })
          .exactOptional(),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        orgID: z.string(),
        name: z.string(),
        description: z.string().exactOptional(),
        selected: z.array(z.string()).exactOptional(),
        labels: LabelsSchema.exactOptional(),
        arguments: VariablePropertiesSchema,
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(VariableSchema),
  deleteVariablesVariableID: oc
    .route({
      method: 'DELETE',
      path: '/variables/{variableID}',
      tags: ['Variables'],
      summary: 'Delete a variable',
      successStatus: 204,
      successDescription: 'Variable deleted',
    })
    .input(z.object({ variableID: z.string() })),
  patchVariablesVariableID: oc
    .route({
      method: 'PATCH',
      path: '/variables/{variableID}',
      tags: ['Variables'],
      summary: 'Update a variable',
      successDescription: 'Variable updated',
    })
    .input(
      z.object({
        variableID: z.string(),
        links: z
          .object({
            self: z.url().exactOptional(),
            org: z.url().exactOptional(),
            labels: z.url().exactOptional(),
          })
          .meta({ readOnly: true })
          .exactOptional(),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        orgID: z.string(),
        name: z.string(),
        description: z.string().exactOptional(),
        selected: z.array(z.string()).exactOptional(),
        labels: LabelsSchema.exactOptional(),
        arguments: VariablePropertiesSchema,
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(VariableSchema),
  getSources: oc
    .route({
      method: 'GET',
      path: '/sources',
      tags: ['Sources'],
      summary: 'List all sources',
      successDescription: 'A list of sources',
    })
    .input(z.object({ org: z.string().exactOptional() }))
    .output(SourcesSchema),
  postSources: oc
    .route({
      method: 'POST',
      path: '/sources',
      tags: ['Sources'],
      summary: 'Create a source',
      successStatus: 201,
      successDescription: 'Created Source',
    })
    .input(SourceSchema)
    .output(SourceSchema),
  getSourcesSourceID: oc
    .route({
      method: 'GET',
      path: '/sources/{sourceID}',
      tags: ['Sources'],
      summary: 'Retrieve a source',
      successDescription: 'A source',
    })
    .input(z.object({ sourceID: z.string() }))
    .output(SourceSchema),
  deleteSourcesSourceID: oc
    .route({
      method: 'DELETE',
      path: '/sources/{sourceID}',
      tags: ['Sources'],
      summary: 'Delete a source',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(z.object({ sourceID: z.string() })),
  patchSourcesSourceID: oc
    .route({
      method: 'PATCH',
      path: '/sources/{sourceID}',
      tags: ['Sources'],
      summary: 'Update a Source',
      successDescription: 'Created Source',
    })
    .input(
      z.object({
        sourceID: z.string(),
        links: z
          .object({
            self: z.string().exactOptional(),
            query: z.string().exactOptional(),
            health: z.string().exactOptional(),
            buckets: z.string().exactOptional(),
          })
          .exactOptional(),
        id: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        default: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        type: z.enum(['v1', 'v2', 'self']).exactOptional(),
        url: z.url().exactOptional(),
        insecureSkipVerify: z.boolean().exactOptional(),
        telegraf: z.string().exactOptional(),
        token: z.string().exactOptional(),
        username: z.string().exactOptional(),
        password: z.string().exactOptional(),
        sharedSecret: z.string().exactOptional(),
        metaUrl: z.url().exactOptional(),
        defaultRP: z.string().exactOptional(),
        languages: z
          .array(z.enum(['flux', 'influxql']))
          .meta({ readOnly: true })
          .exactOptional(),
      }),
    )
    .output(SourceSchema),
  getSourcesSourceIDHealth: oc
    .route({
      method: 'GET',
      path: '/sources/{sourceID}/health',
      tags: ['Sources'],
      summary: 'Get the health of a source',
      successDescription: 'The source is healthy',
    })
    .input(z.object({ sourceID: z.string() }))
    .output(HealthCheckSchema),
  getSourcesSourceIDBuckets: oc
    .route({
      method: 'GET',
      path: '/sources/{sourceID}/buckets',
      tags: ['Sources', 'Buckets'],
      summary: 'Get buckets in a source',
      successDescription: 'A source',
    })
    .input(z.object({ sourceID: z.string(), org: z.string().exactOptional() }))
    .output(BucketsSchema),
  getScrapers: oc
    .route({
      method: 'GET',
      path: '/scrapers',
      tags: ['Scraper Targets'],
      summary: 'List all scraper targets',
      successDescription: 'All scraper targets',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        orgID: z.string().exactOptional(),
        org: z.string().exactOptional(),
      }),
    )
    .output(ScraperTargetResponsesSchema),
  postScrapers: oc
    .route({
      method: 'POST',
      path: '/scrapers',
      tags: ['Scraper Targets'],
      summary: 'Create a scraper target',
      successStatus: 201,
      successDescription: 'Scraper target created',
    })
    .input(ScraperTargetRequestSchema)
    .output(ScraperTargetResponseSchema),
  getScrapersScraperTargetID: oc
    .route({
      method: 'GET',
      path: '/scrapers/{scraperTargetID}',
      tags: ['Scraper Targets'],
      summary: 'Retrieve a scraper target',
      successDescription: 'The scraper target',
    })
    .input(z.object({ scraperTargetID: z.string() }))
    .output(ScraperTargetResponseSchema),
  deleteScrapersScraperTargetID: oc
    .route({
      method: 'DELETE',
      path: '/scrapers/{scraperTargetID}',
      tags: ['Scraper Targets'],
      summary: 'Delete a scraper target',
      successStatus: 204,
      successDescription: 'Scraper target deleted',
    })
    .input(z.object({ scraperTargetID: z.string() })),
  patchScrapersScraperTargetID: oc
    .route({
      method: 'PATCH',
      path: '/scrapers/{scraperTargetID}',
      tags: ['Scraper Targets'],
      summary: 'Update a scraper target',
      successDescription: 'Scraper target updated',
    })
    .input(
      z.object({
        scraperTargetID: z.string(),
        name: z.string().meta({ description: 'The name of the scraper target.' }).exactOptional(),
        type: z
          .literal('prometheus')
          .meta({ description: 'The type of the metrics to be parsed.' })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'The URL of the metrics endpoint.',
            examples: ['http://localhost:9090/metrics'],
          })
          .exactOptional(),
        orgID: z.string().meta({ description: 'The organization ID.' }).exactOptional(),
        bucketID: z
          .string()
          .meta({ description: 'The ID of the bucket to write to.' })
          .exactOptional(),
        allowInsecure: z
          .boolean()
          .default(false)
          .meta({ description: 'Skip TLS verification on endpoint.' })
          .exactOptional(),
      }),
    )
    .output(ScraperTargetResponseSchema),
  getScrapersScraperTargetIDLabels: oc
    .route({
      method: 'GET',
      path: '/scrapers/{scraperTargetID}/labels',
      tags: ['Scraper Targets'],
      summary: 'List all labels for a scraper target',
      successDescription: 'A list of labels for a scraper target.',
    })
    .input(z.object({ scraperTargetID: z.string() }))
    .output(LabelsResponseSchema),
  postScrapersScraperTargetIDLabels: oc
    .route({
      method: 'POST',
      path: '/scrapers/{scraperTargetID}/labels',
      tags: ['Scraper Targets'],
      summary: 'Add a label to a scraper target',
      successStatus: 201,
      successDescription: 'The newly added label',
    })
    .input(
      z.object({
        scraperTargetID: z.string(),
        labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
      }),
    )
    .output(LabelResponseSchema),
  deleteScrapersScraperTargetIDLabelsLabelID: oc
    .route({
      method: 'DELETE',
      path: '/scrapers/{scraperTargetID}/labels/{labelID}',
      tags: ['Scraper Targets'],
      summary: 'Delete a label from a scraper target',
      successStatus: 204,
      successDescription: 'Delete has been accepted',
    })
    .input(z.object({ scraperTargetID: z.string(), labelID: z.string() })),
  getScrapersScraperTargetIDMembers: oc
    .route({
      method: 'GET',
      path: '/scrapers/{scraperTargetID}/members',
      tags: ['Scraper Targets'],
      summary: 'List all users with member privileges for a scraper target',
      successDescription: 'A list of scraper target members',
    })
    .input(z.object({ scraperTargetID: z.string() }))
    .output(ResourceMembersSchema),
  postScrapersScraperTargetIDMembers: oc
    .route({
      method: 'POST',
      path: '/scrapers/{scraperTargetID}/members',
      tags: ['Scraper Targets'],
      summary: 'Add a member to a scraper target',
      successStatus: 201,
      successDescription: 'Member added to scraper targets',
    })
    .input(
      z.object({
        scraperTargetID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceMemberSchema),
  deleteScrapersScraperTargetIDMembersUserID: oc
    .route({
      method: 'DELETE',
      path: '/scrapers/{scraperTargetID}/members/{userID}',
      tags: ['Scraper Targets'],
      summary: 'Remove a member from a scraper target',
      successStatus: 204,
      successDescription: 'Member removed',
    })
    .input(z.object({ userID: z.string(), scraperTargetID: z.string() })),
  getScrapersScraperTargetIDOwners: oc
    .route({
      method: 'GET',
      path: '/scrapers/{scraperTargetID}/owners',
      tags: ['Scraper Targets'],
      summary: 'List all owners of a scraper target',
      successDescription: 'A list of scraper target owners',
    })
    .input(z.object({ scraperTargetID: z.string() }))
    .output(ResourceOwnersSchema),
  postScrapersScraperTargetIDOwners: oc
    .route({
      method: 'POST',
      path: '/scrapers/{scraperTargetID}/owners',
      tags: ['Scraper Targets'],
      summary: 'Add an owner to a scraper target',
      successStatus: 201,
      successDescription: 'Scraper target owner added',
    })
    .input(
      z.object({
        scraperTargetID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceOwnerSchema),
  deleteScrapersScraperTargetIDOwnersUserID: oc
    .route({
      method: 'DELETE',
      path: '/scrapers/{scraperTargetID}/owners/{userID}',
      tags: ['Scraper Targets'],
      summary: 'Remove an owner from a scraper target',
      successStatus: 204,
      successDescription: 'Owner removed',
    })
    .input(z.object({ userID: z.string(), scraperTargetID: z.string() })),
  getBackupKv: oc.route({
    method: 'GET',
    path: '/backup/kv',
    tags: ['Backup'],
    summary:
      "Download snapshot of metadata stored in the server's embedded KV store. Don't use with InfluxDB versions greater than InfluxDB 2.1.x.",
    description:
      "Retrieves a snapshot of metadata stored in the server's embedded KV store.\nInfluxDB versions greater than 2.1.x don't include metadata stored in embedded SQL;\navoid using this endpoint with versions greater than 2.1.x.\n",
    deprecated: true,
    successDescription: 'Success. The response contains a snapshot of KV metadata.',
  }),
  getBackupMetadata: oc.route({
    method: 'GET',
    path: '/backup/metadata',
    tags: ['Backup'],
    summary: 'Download snapshot of all metadata in the server',
    successDescription: 'Snapshot of metadata',
  }),
  getBackupShardsShardID: oc
    .route({
      method: 'GET',
      path: '/backup/shards/{shardID}',
      tags: ['Backup'],
      summary: 'Download snapshot of all TSM data in a shard',
      successDescription: 'TSM snapshot.',
    })
    .input(
      z.object({
        shardID: z.coerce.bigint().pipe(z.int64()),
        since: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
  postRestoreKv: oc
    .route({
      method: 'POST',
      path: '/restore/kv',
      tags: ['Restore'],
      summary: 'Overwrite the embedded KV store on the server with a backed-up snapshot.',
      successDescription: 'KV store successfully overwritten.',
    })
    .output(
      z.object({
        token: z
          .string()
          .meta({
            description:
              'token is the root token for the instance after restore (this is overwritten during the restore)',
          })
          .exactOptional(),
      }),
    ),
  postRestoreSql: oc.route({
    method: 'POST',
    path: '/restore/sql',
    tags: ['Restore'],
    summary: 'Overwrite the embedded SQL store on the server with a backed-up snapshot.',
    successStatus: 204,
    successDescription: 'SQL store successfully overwritten.',
  }),
  postRestoreBucketBucketID: oc
    .route({
      method: 'POST',
      path: '/restore/bucket/{bucketID}',
      tags: ['Restore'],
      summary: 'Overwrite storage metadata for a bucket with shard info from a backup.',
      deprecated: true,
      successDescription: 'ID mappings for shards in bucket.',
    })
    .input(z.object({ bucketID: z.string() }))
    .output(z.string()),
  postRestoreBucketMetadata: oc
    .route({
      method: 'POST',
      path: '/restore/bucketMetadata',
      tags: ['Restore'],
      summary: 'Create a new bucket pre-seeded with shard info from a backup.',
      successStatus: 201,
      successDescription: 'ID mappings for shards in new bucket.',
    })
    .input(BucketMetadataManifestSchema)
    .output(RestoredBucketMappingsSchema),
  postRestoreShardsShardID: oc
    .route({
      method: 'POST',
      path: '/restore/shards/{shardID}',
      tags: ['Restore'],
      summary: 'Restore a TSM snapshot into a shard.',
      successStatus: 204,
      successDescription: 'TSM snapshot successfully restored.',
    })
    .input(z.object({ shardID: z.string() })),
  getConfig: oc
    .route({
      method: 'GET',
      path: '/config',
      tags: ['Config', 'System information endpoints'],
      summary: 'Retrieve runtime configuration',
      description:
        'Returns the active runtime configuration of the InfluxDB instance.\n\nIn InfluxDB v2.2+, use this endpoint to view your active runtime configuration,\nincluding flags and environment variables.\n\n#### Related guides\n\n- [View your runtime server configuration](https://docs.influxdata.com/influxdb/latest/reference/config-options/#view-your-runtime-server-configuration)\n',
      successDescription:
        'Success.\nThe response body contains the active runtime configuration of the InfluxDB instance.\n',
    })
    .output(ConfigSchema),
  getRemotes: oc
    .route({
      method: 'GET',
      path: '/remotes',
      tags: ['RemoteConnections'],
      summary: 'List all remote connections',
      successDescription: 'List of remote connections',
    })
    .input(
      z.object({
        orgID: z.string(),
        name: z.string().exactOptional(),
        remoteURL: z.url().exactOptional(),
      }),
    )
    .output(RemoteConnectionsSchema),
  postRemotes: oc
    .route({
      method: 'POST',
      path: '/remotes',
      tags: ['RemoteConnections'],
      summary: 'Register a new remote connection',
      successStatus: 201,
      successDescription: 'Remote connection saved',
    })
    .input(RemoteConnectionCreationRequestSchema)
    .output(RemoteConnectionSchema),
  getRemotesRemoteID: oc
    .route({
      method: 'GET',
      path: '/remotes/{remoteID}',
      tags: ['RemoteConnections'],
      summary: 'Retrieve a remote connection',
      successDescription: 'Remote connection',
    })
    .input(z.object({ remoteID: z.string() }))
    .output(RemoteConnectionSchema),
  deleteRemotesRemoteID: oc
    .route({
      method: 'DELETE',
      path: '/remotes/{remoteID}',
      tags: ['RemoteConnections'],
      summary: 'Delete a remote connection',
      successStatus: 204,
      successDescription: 'Remote connection info deleted.',
    })
    .input(z.object({ remoteID: z.string() })),
  patchRemotesRemoteID: oc
    .route({
      method: 'PATCH',
      path: '/remotes/{remoteID}',
      tags: ['RemoteConnections'],
      summary: 'Update a remote connection',
      successDescription: 'Updated information saved',
    })
    .input(
      z.object({
        remoteID: z.string(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        remoteURL: z.url().exactOptional(),
        remoteAPIToken: z.string().exactOptional(),
        remoteOrgID: z.string().exactOptional(),
        allowInsecureTLS: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(RemoteConnectionSchema),
  getReplications: oc
    .route({
      method: 'GET',
      path: '/replications',
      tags: ['Replications'],
      summary: 'List all replications',
      successDescription: 'List of replications',
    })
    .input(
      z.object({
        orgID: z.string(),
        name: z.string().exactOptional(),
        remoteID: z.string().exactOptional(),
        localBucketID: z.string().exactOptional(),
      }),
    )
    .output(ReplicationsSchema),
  postReplications: oc
    .route({
      method: 'POST',
      path: '/replications',
      tags: ['Replications'],
      summary: 'Register a new replication',
      successStatus: 201,
      successDescription: 'Replication saved',
    })
    .input(
      z.object({
        validate: z.stringbool().default(false).exactOptional(),
        name: z.string(),
        description: z.string().exactOptional(),
        orgID: z.string(),
        remoteID: z.string(),
        localBucketID: z.string(),
        remoteBucketID: z.string().exactOptional(),
        remoteBucketName: z.string().exactOptional(),
        maxQueueSizeBytes: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(33554430n))
          .default(67108860n),
        dropNonRetryableData: z.boolean().default(false).exactOptional(),
        maxAgeSeconds: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(604800n),
      }),
    )
    .output(ReplicationSchema),
  getReplicationsReplicationID: oc
    .route({
      method: 'GET',
      path: '/replications/{replicationID}',
      tags: ['Replications'],
      summary: 'Retrieve a replication',
      successDescription: 'Replication',
    })
    .input(z.object({ replicationID: z.string() }))
    .output(ReplicationSchema),
  deleteReplicationsReplicationID: oc
    .route({
      method: 'DELETE',
      path: '/replications/{replicationID}',
      tags: ['Replications'],
      summary: 'Delete a replication',
      successStatus: 204,
      successDescription: 'Replication deleted.',
    })
    .input(z.object({ replicationID: z.string() })),
  patchReplicationsReplicationID: oc
    .route({
      method: 'PATCH',
      path: '/replications/{replicationID}',
      tags: ['Replications'],
      summary: 'Update a replication',
      successDescription: 'Updated information saved',
    })
    .input(
      z.object({
        replicationID: z.string(),
        validate: z.stringbool().default(false).exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        remoteID: z.string().exactOptional(),
        remoteBucketID: z.string().exactOptional(),
        remoteBucketName: z.string().exactOptional(),
        maxQueueSizeBytes: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(33554430n))
          .exactOptional(),
        dropNonRetryableData: z.boolean().exactOptional(),
        maxAgeSeconds: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .exactOptional(),
      }),
    )
    .output(ReplicationSchema),
  postReplicationsReplicationIDValidate: oc
    .route({
      method: 'POST',
      path: '/replications/{replicationID}/validate',
      tags: ['Replications'],
      summary: 'Validate a replication',
      successStatus: 204,
      successDescription: 'Replication is valid',
    })
    .input(z.object({ replicationID: z.string() })),
  getDashboards: oc
    .route({
      method: 'GET',
      path: '/dashboards',
      tags: ['Dashboards'],
      summary: 'List dashboards',
      description:
        'Lists [dashboards](https://docs.influxdata.com/influxdb/latest/reference/glossary/#dashboard).\n\n#### Related guides\n\n- [Manage dashboards](https://docs.influxdata.com/influxdb/latest/visualize-data/dashboards/).\n',
      successDescription: 'Success. The response body contains dashboards.',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        descending: z.stringbool().default(false).exactOptional(),
        owner: z.string().exactOptional(),
        sortBy: z.enum(['ID', 'CreatedAt', 'UpdatedAt']).exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        orgID: z.string().exactOptional(),
        org: z.string().exactOptional(),
      }),
    )
    .output(DashboardsSchema),
  postDashboards: oc
    .route({
      method: 'POST',
      path: '/dashboards',
      tags: ['Dashboards'],
      summary: 'Create a dashboard',
      successStatus: 201,
      successDescription: 'Success. The dashboard is created.',
    })
    .input(CreateDashboardRequestSchema)
    .output(z.xor([DashboardSchema, DashboardWithViewPropertiesSchema])),
  getTasks: oc
    .route({
      method: 'GET',
      path: '/tasks',
      tags: ['Data I/O endpoints', 'Tasks'],
      summary: 'List tasks',
      description:
        'Retrieves a list of [tasks](https://docs.influxdata.com/influxdb/latest/reference/glossary/#task).\n\nTo limit which tasks are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all tasks up to the default `limit`.\n\n#### Related guide\n\n- [Process data with InfluxDB tasks](https://docs.influxdata.com/influxdb/latest/process-data/)\n',
      successDescription: 'Success.\nThe response body contains the list of tasks.\n',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        after: z.string().exactOptional(),
        user: z.string().exactOptional(),
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        status: z.enum(['active', 'inactive']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        type: z.enum(['basic', 'system']).exactOptional(),
      }),
    )
    .output(TasksSchema),
  postTasks: oc
    .route({
      method: 'POST',
      path: '/tasks',
      tags: ['Data I/O endpoints', 'Tasks'],
      summary: 'Create a task',
      description:
        'Creates a [task](https://docs.influxdata.com/influxdb/latest/reference/glossary/#task)  and returns the task.\n\n#### Related guides\n\n- [Get started with tasks](https://docs.influxdata.com/influxdb/latest/process-data/get-started/)\n- [Create a task](https://docs.influxdata.com/influxdb/latest/process-data/manage-tasks/create-task/)\n- [Common tasks](https://docs.influxdata.com/influxdb/latest/process-data/common-tasks/)\n- [Task configuration options](https://docs.influxdata.com/influxdb/latest/process-data/task-options/)\n',
      successStatus: 201,
      successDescription: 'Success. The response body contains a `tasks` list with the task.',
    })
    .input(TaskCreateRequestSchema)
    .output(TaskSchema),
  getTasksTaskID: oc
    .route({
      method: 'GET',
      path: '/tasks/{taskID}',
      tags: ['Data I/O endpoints', 'Tasks'],
      summary: 'Retrieve a task',
      description:
        'Retrieves a [task](https://docs.influxdata.com/influxdb/latest/reference/glossary/#task).\n',
      successDescription: 'Success. The response body contains the task.',
    })
    .input(z.object({ taskID: z.string() }))
    .output(TaskSchema),
  deleteTasksTaskID: oc
    .route({
      method: 'DELETE',
      path: '/tasks/{taskID}',
      tags: ['Tasks'],
      summary: 'Delete a task',
      description:
        'Deletes a task and associated records.\n\nUse this endpoint to delete a task and all associated records (task runs, logs, and labels).\nOnce the task is deleted, InfluxDB cancels all scheduled runs of the task.\n\nIf you want to disable a task instead of delete it, [update the task status to `inactive`](#operation/PatchTasksID).\n',
      successStatus: 204,
      successDescription: 'Success. The task and runs are deleted. Scheduled runs are canceled.',
    })
    .input(z.object({ taskID: z.string() })),
  patchTasksTaskID: oc
    .route({
      method: 'PATCH',
      path: '/tasks/{taskID}',
      tags: ['Tasks'],
      summary: 'Update a task',
      description:
        'Updates a task and then cancels all scheduled runs of the task.\n\nUse this endpoint to set, modify, and clear task properties (for example: `cron`, `name`, `flux`, `status`).\nOnce InfluxDB applies the update, it cancels all previously scheduled runs of the task.\n\nTo update a task, pass an object that contains the updated key-value pairs.\nTo activate or inactivate a task, set the `status` property.\n_`"status": "inactive"`_ cancels scheduled runs and prevents manual runs of the task.\n',
      successDescription: 'Success. The response body contains the updated task.',
    })
    .input(
      z.object({
        taskID: z.string(),
        status: TaskStatusTypeSchema.exactOptional(),
        flux: z
          .string()
          .meta({ description: 'The Flux script that the task runs.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: "Update the 'name' option in the flux script." })
          .exactOptional(),
        every: z
          .string()
          .meta({ description: "Update the 'every' option in the flux script." })
          .exactOptional(),
        cron: z
          .string()
          .meta({ description: "Update the 'cron' option in the flux script." })
          .exactOptional(),
        offset: z
          .string()
          .meta({ description: "Update the 'offset' option in the flux script." })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Update the description of the task.' })
          .exactOptional(),
      }),
    )
    .output(TaskSchema),
}
