import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ASTResponseSchema,
  AnalyzeQueryResponseSchema,
  AuthorizationPostRequestSchema,
  AuthorizationSchema,
  AuthorizationsSchema,
  BucketSchema,
  BucketsSchema,
  CellSchema,
  CellWithViewPropertiesSchema,
  CheckSchema,
  ChecksSchema,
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
  IsOnboardingSchema,
  LabelCreateRequestSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  LabelsSchema,
  LanguageRequestSchema,
  LimitSchema,
  LinksSchema,
  LogsSchema,
  MeasurementSchemaColumnSchema,
  MeasurementSchemaListSchema,
  MeasurementSchemaSchema,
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
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  RoutesSchema,
  RunSchema,
  RunsSchema,
  SecretKeysResponseSchema,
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
      "Authenticates [Basic authentication credentials](#section/Authentication/BasicAuthentication)\nfor a [user](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user),\nand then, if successful, generates a user session.\n\nTo authenticate a user, pass the HTTP `Authorization` header with the\n`Basic` scheme and the base64-encoded username and password.\nFor syntax and more information, see [Basic Authentication](#section/Authentication/BasicAuthentication) for\nsyntax and more information.\n\nIf authentication is successful, InfluxDB creates a new session for the user\nand then returns the session cookie in the `Set-Cookie` response header.\n\nInfluxDB stores user sessions in memory only.\nThey expire within ten minutes and during restarts of the InfluxDB instance.\n\n#### User sessions with authorizations\n\n- In InfluxDB Cloud, a user session inherits all the user's permissions for\n  the organization.\n- In InfluxDB OSS, a user session inherits all the user's permissions for all\n  the organizations that the user belongs to.\n\n#### Related endpoints\n\n- [Signout](#tag/Signout)\n",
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
      "Retrieves the status and InfluxDB version of the instance.\n\nUse this endpoint to monitor uptime for the InfluxDB instance. The response\nreturns a HTTP `204` status code to inform you the instance is available.\n\n#### InfluxDB Cloud\n\n- Isn't versioned and doesn't return `X-Influxdb-Version` in the headers.\n\n#### Related guides\n\n- [Influx ping](https://docs.influxdata.com/influxdb/cloud/reference/cli/influx/ping/)\n",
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
        'Lists database retention policy (DBRP) mappings.\n\n#### Related guide\n\n- [Database and retention policy mapping](https://docs.influxdata.com/influxdb/cloud/reference/api/influxdb-1x/dbrp/)\n',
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
        'Creates a database retention policy (DBRP) mapping and returns the mapping.\n\nUse this endpoint to add InfluxDB 1.x API compatibility to your\nInfluxDB Cloud or InfluxDB OSS 2.x buckets. Your buckets must contain a\nDBRP mapping in order to query and write using the InfluxDB 1.x API.\nobject.\n\n#### Related guide\n\n- [Database and retention policy mapping](https://docs.influxdata.com/influxdb/cloud/reference/api/influxdb-1x/dbrp/)\n',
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
        'Retrieves the specified retention policy (DBRP) mapping.\n\n#### Related guide\n\n- [Database and retention policy mapping](https://docs.influxdata.com/influxdb/cloud/reference/api/influxdb-1x/dbrp/)\n',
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
        'Deletes the specified database retention policy (DBRP) mapping.\n\n#### Related guide\n\n- [Database and retention policy mapping](https://docs.influxdata.com/influxdb/cloud/reference/api/influxdb-1x/dbrp/)\n',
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
        'Writes data to a bucket.\n\nUse this endpoint to send data in [line protocol](https://docs.influxdata.com/influxdb/cloud/reference/syntax/line-protocol/) format to InfluxDB.\n\n#### InfluxDB Cloud\n\n- Does the following when you send a write request:\n\n  1. Validates the request and queues the write.\n  2. If queued, responds with _success_ (HTTP `2xx` status code); _error_ otherwise.\n  3. Handles the delete asynchronously and reaches eventual consistency.\n\n  To ensure that InfluxDB Cloud handles writes and deletes in the order you request them,\n  wait for a success response (HTTP `2xx` status code) before you send the next request.\n\n  Because writes and deletes are asynchronous, your change might not yet be readable\n  when you receive the response.\n\n#### InfluxDB OSS\n\n- Validates the request and handles the write synchronously.\n- If all points were written successfully, responds with HTTP `2xx` status code;\n  otherwise, returns the first line that failed.\n\n#### Required permissions\n\n- `write-buckets` or `write-bucket BUCKET_ID`.\n\n *`BUCKET_ID`* is the ID of the destination bucket.\n\n#### Rate limits (with InfluxDB Cloud)\n\n`write` rate limits apply.\nFor more information, see [limits and adjustable quotas](https://docs.influxdata.com/influxdb/cloud/account-management/limits/).\n\n#### Related guides\n\n- [Write data with the InfluxDB API](https://docs.influxdata.com/influxdb/cloud/write-data/developer-tools/api)\n- [Optimize writes to InfluxDB](https://docs.influxdata.com/influxdb/cloud/write-data/best-practices/optimize-writes/)\n- [Troubleshoot issues writing data](https://docs.influxdata.com/influxdb/cloud/write-data/troubleshoot/)\n',
      successStatus: 204,
      successDescription:
        'Success.\n\n#### InfluxDB Cloud\n\n- Validated and queued the request.\n- Handles the write asynchronously - the write might not have completed yet.\n\n#### InfluxDB OSS\n\n- Successfully wrote all points in the batch.\n\n#### Related guides\n\n- [How to check for write errors](https://docs.influxdata.com/influxdb/cloud/write-data/troubleshoot/)\n',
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
        'Deletes data from a bucket.\n\nUse this endpoint to delete points from a bucket in a specified time range.\n\n#### InfluxDB Cloud\n\n- Does the following when you send a delete request:\n\n  1. Validates the request and queues the delete.\n  2. If queued, responds with _success_ (HTTP `2xx` status code); _error_ otherwise.\n  3. Handles the delete asynchronously and reaches eventual consistency.\n\nTo ensure that InfluxDB Cloud handles writes and deletes in the order you request them,\nwait for a success response (HTTP `2xx` status code) before you send the next request.\n\nBecause writes and deletes are asynchronous, your change might not yet be readable\nwhen you receive the response.\n\n#### InfluxDB OSS\n\n- Validates the request, handles the delete synchronously,\n  and then responds with success or failure.\n\n#### Required permissions\n\n- `write-buckets` or `write-bucket BUCKET_ID`.\n\n*`BUCKET_ID`* is the ID of the destination bucket.\n\n#### Rate limits (with InfluxDB Cloud)\n\n`write` rate limits apply.\nFor more information, see [limits and adjustable quotas](https://docs.influxdata.com/influxdb/cloud/account-management/limits/).\n\n#### Related guides\n\n- [Delete data](https://docs.influxdata.com/influxdb/cloud/write-data/delete-data/)\n- Learn how to use [delete predicate syntax](https://docs.influxdata.com/influxdb/cloud/reference/syntax/delete-predicate/).\n- Learn how InfluxDB handles [deleted tags](https://docs.influxdata.com/flux/v0.x/stdlib/influxdata/influxdb/schema/measurementtagkeys/)\n  and [deleted fields](https://docs.influxdata.com/flux/v0.x/stdlib/influxdata/influxdb/schema/measurementfieldkeys/).\n',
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
              'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#rfc3339-timestamp)).\nThe earliest time to delete from.\n',
          }),
        stop: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'A timestamp ([RFC3339 date/time format](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#rfc3339-timestamp)).\nThe latest time to delete from.\n',
          }),
        predicate: z
          .string()
          .meta({
            description:
              'An expression in [delete predicate syntax](https://docs.influxdata.com/influxdb/cloud/reference/syntax/delete-predicate/).\n',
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
        'Analyzes a Flux query and returns a complete package source [Abstract Syntax\nTree (AST)](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#abstract-syntax-tree-ast)\nfor the query.\n\nUse this endpoint for deep query analysis such as debugging unexpected query\nresults.\n\nA Flux query AST provides a semantic, tree-like representation with contextual\ninformation about the query. The AST illustrates how the query is distributed\ninto different components for execution.\n\n#### Limitations\n\n-  The endpoint doesn\'t validate values in the query--for example:\n\n    The following sample Flux query has correct syntax, but contains an incorrect `from()` property key:\n\n    ```js\n    from(foo: "iot_center")\n        |> range(start: -90d)\n        |> filter(fn: (r) => r._measurement == "environment")\n    ```\n\n    The following sample JSON shows how to pass the query in the request body:\n\n    ```js\n    from(foo: "iot_center")\n    |> range(start: -90d)\n    |> filter(fn: (r) => r._measurement == "environment")\n    ```\n\n    The following code sample shows how to pass the query as JSON in the request body:\n\n    ```json\n    { "query": "from(foo: \\"iot_center\\")\\\n                    |> range(start: -90d)\\\n                    |> filter(fn: (r) => r._measurement == \\"environment\\")"\n    }\n    ```\n\n    Passing this to `/api/v2/query/ast` will return a successful response\n    with a generated AST.\n',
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
        'Retrieves data from buckets.\n\nUse this endpoint to send a Flux query request and retrieve data from a bucket.\n\n#### Rate limits (with InfluxDB Cloud)\n\n`read` rate limits apply.\nFor more information, see [limits and adjustable quotas](https://docs.influxdata.com/influxdb/cloud/account-management/limits/).\n\n#### Related guides\n\n- [Query with the InfluxDB API](https://docs.influxdata.com/influxdb/cloud/query-data/execute-queries/influx-api/)\n- [Get started with Flux](https://docs.influxdata.com/flux/v0.x/get-started/)\n',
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
        'Lists [buckets](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#bucket).\n\nInfluxDB retrieves buckets owned by the\n[organization](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#organization)\nassociated with the authorization\n([API token](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#token)).\nTo limit which buckets are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all buckets up to the\ndefault `limit`.\n\n#### InfluxDB OSS\n\n- If you use an _[operator token](https://docs.influxdata.com/influxdb/cloud/security/tokens/#operator-token)_\n  to authenticate your request, InfluxDB retrieves resources for _all\n  organizations_ in the instance.\n  To retrieve resources for only a specific organization, use the\n  `org` parameter or the `orgID` parameter to specify the organization.\n\n#### Required permissions\n\n| Action                    | Permission required |\n|:--------------------------|:--------------------|\n| Retrieve _user buckets_   | `read-buckets`      |\n| Retrieve [_system buckets_](https://docs.influxdata.com/influxdb/cloud/reference/internals/system-buckets/) | `read-orgs`         |\n\n#### Related Guides\n\n- [Manage buckets](https://docs.influxdata.com/influxdb/cloud/organizations/buckets/)\n',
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
        'Creates a [bucket](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#bucket)\nand returns the bucket resource.\nThe default data\n[retention period](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#retention-period)\nis 30 days.\n\n#### InfluxDB OSS\n\n- A single InfluxDB OSS instance supports active writes or queries for\napproximately 20 buckets across all organizations at a given time.\nReading or writing to more than 20 buckets at a time can adversely affect\nperformance.\n\n#### Limitations\n\n- InfluxDB Cloud Free Plan allows users to create up to two buckets.\nExceeding the bucket quota will result in an HTTP `403` status code.\nFor additional information regarding InfluxDB Cloud offerings, see\n[InfluxDB Cloud Pricing](https://www.influxdata.com/influxdb-cloud-pricing/).\n\n#### Related Guides\n\n- [Create a bucket](https://docs.influxdata.com/influxdb/cloud/organizations/buckets/create-bucket/)\n- [Create bucket CLI reference](https://docs.influxdata.com/influxdb/cloud/reference/cli/influx/bucket/create)\n',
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
        'Deletes a bucket and all associated records.\n\n#### InfluxDB Cloud\n\n- Does the following when you send a delete request:\n\n  1. Validates the request and queues the delete.\n  2. Returns an HTTP `204` status code if queued; _error_ otherwise.\n  3. Handles the delete asynchronously.\n\n#### InfluxDB OSS\n\n- Validates the request, handles the delete synchronously,\nand then responds with success or failure.\n\n#### Limitations\n\n- Only one bucket can be deleted per request.\n\n#### Related Guides\n\n- [Delete a bucket](https://docs.influxdata.com/influxdb/cloud/organizations/buckets/delete-bucket/#delete-a-bucket-in-the-influxdb-ui)\n',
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
        "Updates a bucket.\n\nUse this endpoint to update properties\n(`name`, `description`, and `retentionRules`) of a bucket.\n\n#### InfluxDB Cloud\n\n- Requires the `retentionRules` property in the request body. If you don't\nprovide `retentionRules`, InfluxDB responds with an HTTP `403` status code.\n\n#### InfluxDB OSS\n\n- Doesn't require `retentionRules`.\n\n#### Related Guides\n\n- [Update a bucket](https://docs.influxdata.com/influxdb/cloud/organizations/buckets/update-bucket/)\n",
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
        'Lists all labels for a bucket.\n\nLabels are objects that contain `labelID`, `name`, `description`, and `color`\nkey-value pairs. They may be used for grouping and filtering InfluxDB\nresources.\nLabels are also capable of grouping across different resources--for example,\nyou can apply a label named `air_sensor` to a bucket and a task to quickly\norganize resources.\n\n#### Related guides\n\n- Use the [`/api/v2/labels` InfluxDB API endpoint](#tag/Labels) to retrieve and manage labels.\n- [Manage labels in the InfluxDB UI](https://docs.influxdata.com/influxdb/cloud/visualize-data/labels/)\n',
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
        "Adds a label to a bucket and returns the new label information.\n\nLabels are objects that contain `labelID`, `name`, `description`, and `color`\nkey-value pairs. They may be used for grouping and filtering across one or\nmore kinds of **resources**--for example, you can apply a label named\n`air_sensor` to a bucket and a task to quickly organize resources.\n\n#### Limitations\n\n- Before adding a label to a bucket, you must create the label if you\n  haven't already. To create a label with the InfluxDB API, send a `POST`\n  request to the [`/api/v2/labels` endpoint](#operation/PostLabels)).\n\n#### Related guides\n\n- Use the [`/api/v2/labels` InfluxDB API endpoint](#tag/Labels) to retrieve and manage labels.\n- [Manage labels in the InfluxDB UI](https://docs.influxdata.com/influxdb/cloud/visualize-data/labels/)\n",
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
        'Lists all users for a bucket.\n\nInfluxDB [users](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user) have\npermission to access InfluxDB.\n\n[Members](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#member) are users in\nan organization with access to the specified resource.\n\nUse this endpoint to retrieve all users with access to a bucket.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/cloud/organizations/members/)\n',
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
        'Add a user to a bucket and return the new user information.\n\nInfluxDB [users](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user) have\npermission to access InfluxDB.\n\n[Members](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#member) are users in\nan organization.\n\nUse this endpoint to give a user member privileges to a bucket.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/cloud/organizations/members/)\n',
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
        "Removes a member from a bucket.\n\nUse this endpoint to remove a user's member privileges from a bucket. This\nremoves the user's `read` and `write` permissions for the bucket.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/cloud/organizations/members/)\n",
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
        "Lists all [owners](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#owner)\nof a bucket.\n\nBucket owners have permission to delete buckets and remove user and member\npermissions from the bucket.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Owner permissions are separate from API token permissions.\n- Owner permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `read-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to retrieve a\nlist of owners for.\n\n#### Related endpoints\n\n- [Authorizations](#tag/Authorizations-(API-tokens))\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n",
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
        "Adds an owner to a bucket and returns the [owners](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#owner)\nwith role and user detail.\n\nUse this endpoint to create a _resource owner_ for the bucket.\nBucket owners have permission to delete buckets and remove user and member\npermissions from the bucket.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Owner permissions are separate from API token permissions.\n- Owner permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to add\n  an owner for.\n\n#### Related endpoints\n\n- [Authorizations](#tag/Authorizations-(API-tokens))\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n",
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
        "Removes an owner from a bucket.\n\nUse this endpoint to remove a user's `owner` role for a bucket.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Owner permissions are separate from API token permissions.\n- Owner permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to remove an owner\nfrom.\n\n#### Related endpoints\n\n- [Authorizations](#tag/Authorizations-(API-tokens))\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n",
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
        'Lists [organizations](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#organization/).\n\nTo limit which organizations are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all organizations up to the default `limit`.\n\n#### InfluxDB Cloud\n\n- Only returns the organization that owns the token passed in the request.\n\n#### Related guides\n\n- [View organizations](https://docs.influxdata.com/influxdb/cloud/organizations/view-orgs/)\n',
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
        "Creates an [organization](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#organization)\nand returns the newly created organization.\n\n#### InfluxDB Cloud\n\n- Doesn't allow you to use this endpoint to create organizations.\n\n#### Related guides\n\n- [Manage organizations](https://docs.influxdata.com/influxdb/cloud/organizations)\n",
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
        'Retrieves an organization.\n\nUse this endpoint to retrieve information for a specific organization.\n\n#### Related guides\n\n- [View organizations](https://docs.influxdata.com/influxdb/cloud/organizations/view-orgs/)\n',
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
        "Deletes an organization.\n\nDeleting an organization from InfluxDB Cloud can't be undone.\nOnce deleted, all data associated with the organization is removed.\n\n#### InfluxDB Cloud\n\n- Does the following when you send a delete request:\n\n  1. Validates the request and queues the delete.\n  2. Returns an HTTP `204` status code if queued; _error_ otherwise.\n  3. Handles the delete asynchronously.\n\n#### InfluxDB OSS\n\n- Validates the request, handles the delete synchronously,\nand then responds with success or failure.\n\n#### Limitations\n\n- Only one organization can be deleted per request.\n\n#### Related guides\n\n- [Delete organizations](https://docs.influxdata.com/influxdb/cloud/organizations/delete-orgs/)\n",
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
        'Updates an organization.\n\nUse this endpoint to update properties\n(`name`, `description`) of an organization.\n\nUpdating an organization’s name affects all resources that reference the\norganization by name, including the following:\n\n- Queries\n- Dashboards\n- Tasks\n- Telegraf configurations\n- Templates\n\nIf you change an organization name, be sure to update the organization name\nin these resources as well.\n\n#### Related Guides\n\n- [Update an organization](https://docs.influxdata.com/influxdb/cloud/organizations/update-org/)\n',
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
        "Lists all users that belong to an organization.\n\nInfluxDB [users](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user) have\npermission to access InfluxDB.\n\n[Members](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#member) are users\nwithin the organization.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Member permissions are separate from API token permissions.\n- Member permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `read-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to retrieve\nmembers for.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/cloud/organizations/members/)\n",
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
        "Add a user to an organization.\n\nInfluxDB [users](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user) have\npermission to access InfluxDB.\n\n[Members](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#member) are users\nwithin the organization.\n\n#### InfluxDB Cloud\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Member permissions are separate from API token permissions.\n- Member permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to add a member to.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/users/)\n- [Manage members](https://docs.influxdata.com/influxdb/cloud/organizations/members/)\n",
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
        "Removes a member from an organization.\n\nUse this endpoint to remove a user's member privileges for an organization.\nRemoving member privileges removes the user's `read` and `write` permissions\nfrom the organization.\n\n#### InfluxDB Cloud\n\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Member permissions are separate from API token permissions.\n- Member permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to remove an\nowner from.\n\n#### Related guides\n\n- [Manage members](https://docs.influxdata.com/influxdb/cloud/organizations/members/)\n",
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
        "Removes an [owner](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#owner) from\nthe organization.\n\nOrganization owners have permission to delete organizations and remove user and member\npermissions from the organization.\n\n#### InfluxDB Cloud\n- Doesn't use `owner` and `member` roles.\n  Use [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\n#### Limitations\n\n- Owner permissions are separate from API token permissions.\n- Owner permissions are used in the context of the InfluxDB UI.\n\n#### Required permissions\n\n- `write-orgs INFLUX_ORG_ID`\n\n*`INFLUX_ORG_ID`* is the ID of the organization that you want to\nremove an owner from.\n\n#### Related endpoints\n- [Authorizations](#tag/Authorizations-(API-tokens))\n",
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
        'Lists installed InfluxDB stacks.\n\nTo limit stacks in the response, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all installed stacks\nfor the organization.\n\n#### Related guides\n\n- [View InfluxDB stacks](https://docs.influxdata.com/influxdb/cloud/influxdb-templates/stacks/).\n',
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
        'Creates or initializes a stack.\n\nUse this endpoint to _manually_ initialize a new stack with the following\noptional information:\n\n  - Stack name\n  - Stack description\n  - URLs for template manifest files\n\nTo automatically create a stack when applying templates,\nuse the [/api/v2/templates/apply endpoint](#operation/ApplyTemplate).\n\n#### Required permissions\n\n- `write` permission for the organization\n\n#### Related guides\n\n- [Initialize an InfluxDB stack](https://docs.influxdata.com/influxdb/cloud/influxdb-templates/stacks/init/).\n- [Use InfluxDB templates](https://docs.influxdata.com/influxdb/cloud/influxdb-templates/use/#apply-templates-to-an-influxdb-instance).\n',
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
        "Applies a template to\ncreate or update a [stack](https://docs.influxdata.com/influxdb/cloud/influxdb-templates/stacks/) of InfluxDB\n[resources](https://docs.influxdata.com/influxdb/cloud/reference/cli/influx/export/all/#resources).\nThe response contains the diff of changes and the stack ID.\n\nUse this endpoint to install an InfluxDB template to an organization.\nProvide template URLs or template objects in your request.\nTo customize which template resources are installed, use the `actions`\nparameter.\n\nBy default, when you apply a template, InfluxDB installs the template to\ncreate and update stack resources and then generates a diff of the changes.\nIf you pass `dryRun: true` in the request body, InfluxDB validates the\ntemplate and generates the resource diff, but doesn’t make any\nchanges to your instance.\n\n#### Custom values for templates\n\n- Some templates may contain [environment references](https://docs.influxdata.com/influxdb/cloud/influxdb-templates/create/#include-user-definable-resource-names) for custom metadata.\n  To provide custom values for environment references, pass the _`envRefs`_\n  property in the request body.\n  For more information and examples, see how to\n  [define environment references](https://docs.influxdata.com/influxdb/cloud/influxdb-templates/use/#define-environment-references).\n\n- Some templates may contain queries that use\n  [secrets](https://docs.influxdata.com/influxdb/cloud/security/secrets/).\n  To provide custom secret values, pass the _`secrets`_ property\n  in the request body.\n  Don't expose secret values in templates.\n  For more information, see [how to pass secrets when installing a template](https://docs.influxdata.com/influxdb/cloud/influxdb-templates/use/#pass-secrets-when-installing-a-template).\n\n#### Required permissions\n\n- `write` permissions for resource types in the template.\n\n#### Rate limits (with InfluxDB Cloud)\n\n- Adjustable service quotas apply.\n  For more information, see [limits and adjustable quotas](https://docs.influxdata.com/influxdb/cloud/account-management/limits/).\n\n#### Related guides\n\n- [Use templates](https://docs.influxdata.com/influxdb/cloud/influxdb-templates/use/)\n- [Stacks](https://docs.influxdata.com/influxdb/cloud/influxdb-templates/stacks/)\n",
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
        'Retrieves a list of runs for a [task](https://docs.influxdata.com/influxdb/cloud/process-data/).\n\nTo limit which task runs are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all task runs up to the default `limit`.\n',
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
              "The time [RFC3339 date/time format](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#rfc3339-timestamp)\nused for the run's `now` option.\nDefault is the server _now_ time.\n",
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
        'Retrieves a specific run for a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n\nUse this endpoint to retrieve detail and logs for a specific task run.\n',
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
        "Cancels a running [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n\nUse this endpoint with InfluxDB OSS to cancel a running task.\n\n#### InfluxDB Cloud\n\n- Doesn't support this operation.\n",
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
        'Queues a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task)  run to\nretry and returns the scheduled run.\n\nTo manually start a _new_ task run, use the\n[`POST /api/v2/tasks/{taskID}/runs` endpoint](#operation/PostTasksIDRuns).\n\n#### Limitations\n\n- The task must be _active_ (`status: "active"`).\n',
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
        'Retrieves a list of all logs for a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n\nWhen an InfluxDB task runs, a “run” record is created in the task’s history.\nLogs associated with each run provide relevant log messages, timestamps, and the exit status of the run attempt.\n\nUse this endpoint to retrieve only the log events for a task,\nwithout additional task metadata.\n',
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
        'Retrieves the feature flag key-value pairs configured for the InfluxDB\ninstance.\n_Feature flags_ are configuration options used to develop and test\nexperimental InfluxDB features and are intended for internal use only.\n\nThis endpoint represents the first step in the following three-step process\nto configure feature flags:\n\n1. Use [token authentication](#section/Authentication/TokenAuthentication) or a [user session](#tag/Signin) with this endpoint to retrieve\n   feature flags and their values.\n2. Follow the instructions to [enable, disable, or override values for feature flags](https://docs.influxdata.com/influxdb/cloud/reference/config-options/#feature-flags).\n3. **Optional**: To confirm that your change is applied, do one of the following:\n\n   - Send a request to this endpoint to retrieve the current feature flag values.\n   - Send a request to the [`GET /api/v2/config` endpoint](#operation/GetConfig) to retrieve the\n     current runtime server configuration.\n\n#### Related guides\n\n- [InfluxDB configuration options](https://docs.influxdata.com/influxdb/cloud/reference/config-options/)\n',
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
        'Updates the password for the signed-in [user](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user).\n\nThis endpoint represents the third step in the following three-step process to let a\nuser with a user session update their password:\n  1. Pass the user\'s [Basic authentication credentials](#section/Authentication/BasicAuthentication) to the `POST /api/v2/signin`\n     endpoint to create a user session and generate a session cookie.\n  2. From the response in the first step, extract the session cookie (`Set-Cookie`) header.\n  3. Pass the following in a request to the `PUT /api/v2/me/password` endpoint:\n     - The `Set-Cookie` header from the second step\n     - The `Authorization Basic` header with the user\'s _Basic authentication_ credentials\n     - `{"password": "NEW_PASSWORD"}` in the request body\n\n#### InfluxDB Cloud\n\n- Doesn\'t let you manage user passwords through the API.\n  Use the InfluxDB Cloud user interface (UI) to update your password.\n\n#### Related endpoints\n\n- [Signin](#tag/Signin)\n- [Signout](#tag/Signout)\n- [Users](#tag/Users)\n\n#### Related guides\n\n- [InfluxDB Cloud - Change your password](https://docs.influxdata.com/influxdb/cloud/account-management/change-password/)\n- [InfluxDB OSS - Change your password](https://docs.influxdata.com/influxdb/latest/users/change-password/)\n',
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
        "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nLists all users that have the `member` role for the specified [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n",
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
        "**Deprecated**: Tasks don't use `owner` and `member` roles.\nUse [`/api/v2/authorizations`](#tag/Authorizations-(API-tokens)) to assign user permissions.\n\nRemoves a member from a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n",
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
        "Lists authorizations.\n\nTo limit which authorizations are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all authorizations.\n\n#### InfluxDB Cloud\n\n- InfluxDB Cloud doesn't expose [API token](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#token)\n  values in `GET /api/v2/authorizations` responses;\n  returns `token: redacted` for all authorizations.\n\n#### Required permissions\n\nTo retrieve an authorization, the request must use an API token that has the\nfollowing permissions:\n\n- `read-authorizations`\n- `read-user` for the user that the authorization is scoped to\n\n#### Related guides\n\n- [View tokens](https://docs.influxdata.com/influxdb/cloud/security/tokens/view-tokens/)\n",
      successDescription:
        'Success. The response body contains a list of authorizations.\n\nIf the response body is missing authorizations that you expect, check that the API\ntoken used in the request has `read-user` permission for the users (`userID` property value)\nin those authorizations.\n\n#### InfluxDB OSS\n\n- **Warning**: The response body contains authorizations with their\n  [API token](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#token) values in clear text.\n- If the request uses an  _[operator token](https://docs.influxdata.com/influxdb/latest/security/tokens/#operator-token)_,\n  InfluxDB OSS returns authorizations for all organizations in the instance.\n',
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
        "Creates an authorization and returns the authorization with the\ngenerated API [token](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#token).\n\nUse this endpoint to create an authorization, which generates an API token\nwith permissions to `read` or `write` to a specific resource or `type` of resource.\nThe API token is the authorization's `token` property value.\n\nTo follow best practices for secure API token generation and retrieval,\nInfluxDB enforces access restrictions on API tokens.\n\n  - InfluxDB allows access to the API token value immediately after the authorization is created.\n  - You can’t change access (read/write) permissions for an API token after it’s created.\n  - Tokens stop working when the user who created the token is deleted.\n\nWe recommend the following for managing your tokens:\n\n  - Create a generic user to create and manage tokens for writing data.\n  - Store your tokens in a secure password vault for future access.\n\n#### Required permissions\n\n- `write-authorizations`\n- `write-user` for the user that the authorization is scoped to\n\n#### Related guides\n\n- [Create a token](https://docs.influxdata.com/influxdb/cloud/security/tokens/create-token/)\n",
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
        "Retrieves an authorization.\n\nUse this endpoint to retrieve information about an API token, including\nthe token's permissions and the user that the token is scoped to.\n\n#### InfluxDB OSS\n\n- InfluxDB OSS returns\n  [API token](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#token) values in authorizations.\n- If the request uses an _[operator token](https://docs.influxdata.com/influxdb/latest/security/tokens/#operator-token)_,\n  InfluxDB OSS returns authorizations for all organizations in the instance.\n\n#### Related guides\n\n- [View tokens](https://docs.influxdata.com/influxdb/cloud/security/tokens/view-tokens/)\n",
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
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Security and access endpoints', 'Users'],
      summary: 'List users',
      description:
        "Lists [users](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user).\n\nTo limit which users are returned, pass query parameters in your request.\n\n#### InfluxDB Cloud\n\n- InfluxDB Cloud doesn't allow listing all users through the API.\n  Use the InfluxDB Cloud user interface (UI) to manage account information.\n\n#### Required permissions for InfluxDB Cloud\n\n| Action | Permission required | Restriction |\n|:-------|:--------------------|:------------|\n| List all users | Operator token | InfluxData internal use only |\n| List a specific user | `read-users` or `read-user USER_ID` |\n\n*`USER_ID`* is the ID of the user that you want to retrieve.\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/organizations/users/)\n",
      successDescription:
        "Success. The response contains a list of `users`.\n\n#### InfluxDB Cloud\n\n- Returns an empty `users` list if you don't pass _`id`_ or _`name`_ parameters and don't use an\n  _operator token_.\n  Only InfluxData can access InfluxDB Cloud operator tokens.\n",
    })
    .input(z.object({ name: z.string().exactOptional(), id: z.string().exactOptional() }))
    .output(UsersSchema),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['Users'],
      summary: 'Create a user',
      description:
        "(InfluxData internal use only)\n\nCreates and returns a [user](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user)\nthat can access InfluxDB.\n\n#### InfluxDB Cloud\n\n- InfluxDB Cloud Doesn't let you manage users through the API.\n  Use the InfluxDB Cloud user interface (UI) to manage account information.\n\n#### Required permissions for InfluxDB Cloud\n\n| Action | Permission required | Restriction |\n|:-------|:--------------------|:------------|\n| Create user | Operator token | InfluxData internal use only |\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/organizations/users/)\n",
      successStatus: 201,
      successDescription: 'Success.\nThe response body contains the user.\n',
    })
    .input(UserSchema)
    .output(UserResponseSchema),
  getUsersUserID: oc
    .route({
      method: 'GET',
      path: '/users/{userID}',
      tags: ['Users'],
      summary: 'Retrieve a user',
      description:
        'Retrieves a [user](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user).\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/organizations/users/)\n',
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
        "(InfluxData internal use only)\n\nDeletes a [user](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user).\n\nFor security purposes, once an InfluxDB user account is deleted from an\norganization, the user (and their token) cannot be reactivated.\n\n#### InfluxDB Cloud\n\n- Doesn't let you manage users through the API.\n  Use the InfluxDB Cloud user interface (UI) to manage account information.\n\n#### Required permissions\n\n| Action | Permission required | Restriction |\n|:-------|:--------------------|:------------|\n| Delete user | Operator token | InfluxData internal use only |\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/organizations/users/)\n",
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
        "(InfluxData internal use only)\n\nUpdates a [user](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#user) and returns the user.\n\n#### InfluxDB Cloud\n\n- Doesn't let you manage users through the API.\n  Use the InfluxDB Cloud user interface (UI) to manage account information.\n\n#### Required permissions for InfluxDB Cloud\n\n| Action | Permission required | Restriction |\n|:-------|:--------------------|:------------|\n| Update user | Operator token | InfluxData internal use only |\n\n#### Related guides\n\n- [Manage users](https://docs.influxdata.com/influxdb/cloud/organizations/users/)\n",
      successDescription: 'Success. The response body contains the updated user.',
    })
    .input(
      z.object({
        userID: z.string(),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        name: z.string(),
        status: z
          .enum(['active', 'inactive'])
          .default('active')
          .meta({ description: 'If inactive the user is inactive.' })
          .exactOptional(),
        role: z.enum(['owner', 'member']).exactOptional(),
        org_id: z.string().exactOptional(),
      }),
    )
    .output(UserResponseSchema),
  getSetup: oc
    .route({
      method: 'GET',
      path: '/setup',
      tags: ['Setup'],
      summary: 'Retrieve setup status',
      description:
        'Check if setup is allowed. Returns `true` if no default user, organization, or bucket have been created.',
      successDescription: 'Setup is allowed, true or false',
    })
    .output(IsOnboardingSchema),
  postSetup: oc
    .route({
      method: 'POST',
      path: '/setup',
      tags: ['Setup'],
      summary: 'Create an initial user, organization, and bucket',
      description:
        'Post an onboarding request to create an initial user, organization, and bucket.',
      successStatus: 201,
      successDescription: 'The created default user, bucket, and organization',
    })
    .input(OnboardingRequestSchema)
    .output(OnboardingResponseSchema),
  postSetupUser: oc
    .route({
      method: 'POST',
      path: '/setup/user',
      tags: ['Setup'],
      summary: 'Create a new user, organization, and bucket',
      description: 'Post an onboarding request to create a new user, organization, and bucket.',
      successStatus: 201,
      successDescription: 'The created default user, bucket, and organization.',
    })
    .input(OnboardingRequestSchema)
    .output(OnboardingResponseSchema),
  getVariables: oc
    .route({
      method: 'GET',
      path: '/variables',
      tags: ['Variables'],
      summary: 'List all variables',
      successDescription: 'A list of variables for an organization.',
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
        sort_order: z.int().exactOptional(),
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
        sort_order: z.int().exactOptional(),
        labels: LabelsSchema.exactOptional(),
        arguments: VariablePropertiesSchema,
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(VariableSchema),
  getBucketsBucketIDSchemaMeasurements: oc
    .route({
      method: 'GET',
      path: '/buckets/{bucketID}/schema/measurements',
      tags: ['Bucket Schemas'],
      summary: 'List measurement schemas of a bucket',
      description:
        'Lists _explicit_\n[schemas](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#schema)\n(`"schemaType": "explicit"`) for a bucket.\n\n_Explicit_ schemas are used to enforce column names, tags, fields, and data\ntypes for your data.\n\nBy default, buckets have an _implicit_ schema-type (`"schemaType": "implicit"`)\nthat conforms to your data.\n\n#### Related guides\n\n- [Using bucket schemas](https://www.influxdata.com/blog/new-bucket-schema-option-protect-from-unwanted-schema-changes/)\n',
      successDescription: 'A list of measurement schemas returning summary information.',
    })
    .input(
      z.object({
        bucketID: z.string(),
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(MeasurementSchemaListSchema),
  postBucketsBucketIDSchemaMeasurements: oc
    .route({
      method: 'POST',
      path: '/buckets/{bucketID}/schema/measurements',
      tags: ['Bucket Schemas'],
      summary: 'Create a measurement schema for a bucket',
      description:
        'Creates an _explict_ measurement [schema](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#schema)\nfor a bucket.\n\n_Explicit_ schemas are used to enforce column names, tags, fields, and data\ntypes for your data.\n\nBy default, buckets have an _implicit_ schema-type (`"schemaType": "implicit"`)\nthat conforms to your data.\n\nUse this endpoint to create schemas that prevent non-conforming write requests.\n\n#### Limitations\n\n- Buckets must be created with the "explict" `schemaType` in order to use\nschemas.\n\n#### Related guides\n\n- [Manage bucket schemas](https://docs.influxdata.com/influxdb/cloud/organizations/buckets/bucket-schema/).\n- [Create a bucket with an explicit schema](https://docs.influxdata.com/influxdb/cloud/organizations/buckets/create-bucket/#create-a-bucket-with-an-explicit-schema)\n',
      successStatus: 201,
      successDescription: 'The current version of the measurement schema.',
    })
    .input(
      z.object({
        bucketID: z.string(),
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The [measurement](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#measurement)\nname.\n',
          }),
        columns: z
          .array(MeasurementSchemaColumnSchema)
          .meta({ description: 'Ordered collection of column definitions.' }),
      }),
    )
    .output(MeasurementSchemaSchema),
  getBucketsBucketIDSchemaMeasurementsMeasurementID: oc
    .route({
      method: 'GET',
      path: '/buckets/{bucketID}/schema/measurements/{measurementID}',
      tags: ['Bucket Schemas'],
      summary: 'Retrieve a measurement schema',
      description:
        'Retrieves an explicit measurement [schema](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#schema).\n',
      successDescription: 'Schema definition for a single measurement',
    })
    .input(
      z.object({
        bucketID: z.string(),
        measurementID: z.string(),
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
      }),
    )
    .output(MeasurementSchemaSchema),
  patchBucketsBucketIDSchemaMeasurementsMeasurementID: oc
    .route({
      method: 'PATCH',
      path: '/buckets/{bucketID}/schema/measurements/{measurementID}',
      tags: ['Bucket Schemas'],
      summary: 'Update a measurement schema',
      description:
        "Updates a measurement [schema](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#schema).\n\nUse this endpoint to update the fields (`name`, `type`, and `dataType`) of a\nmeasurement schema.\n\n#### Limitations\n\n- You can't update the `name` of a measurement.\n\n#### Related guides\n\n- [Manage bucket schemas](https://docs.influxdata.com/influxdb/cloud/organizations/buckets/bucket-schema/).\n- [Using bucket schemas](https://www.influxdata.com/blog/new-bucket-schema-option-protect-from-unwanted-schema-changes/).\n",
      successDescription: 'Success.\nThe response body contains the measurement schema.\n',
    })
    .input(
      z.object({
        bucketID: z.string(),
        measurementID: z.string(),
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        columns: z
          .array(MeasurementSchemaColumnSchema)
          .meta({ description: 'An ordered collection of column definitions' }),
      }),
    )
    .output(MeasurementSchemaSchema),
  getOrgsOrgIDLimits: oc
    .route({
      method: 'GET',
      path: '/orgs/{orgID}/limits',
      tags: ['Limits'],
      summary: 'Retrieve limits for an organization',
      successDescription: 'Limits defined for the organization.',
    })
    .input(z.object({ orgID: z.string() }))
    .output(
      z
        .object({ links: LinksSchema.exactOptional(), limits: LimitSchema.exactOptional() })
        .meta({ description: 'These are org limits similar to those configured in/by quartz.' }),
    ),
  getOrgsOrgIDUsage: oc
    .route({
      method: 'GET',
      path: '/orgs/{orgID}/usage',
      tags: ['Usage'],
      summary: 'Retrieve usage for an organization',
      successDescription: 'Usage data',
    })
    .input(
      z.object({
        orgID: z.string(),
        start: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        stop: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        raw: z.stringbool().default(false).exactOptional(),
      }),
    ),
  getDashboards: oc
    .route({
      method: 'GET',
      path: '/dashboards',
      tags: ['Dashboards'],
      summary: 'List dashboards',
      description:
        'Lists [dashboards](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#dashboard).\n\n#### Related guides\n\n- [Manage dashboards](https://docs.influxdata.com/influxdb/cloud/visualize-data/dashboards/).\n',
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
        descending: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(100),
          )
          .default(20)
          .exactOptional(),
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
      summary: 'List all tasks',
      description:
        'Retrieves a list of [tasks](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n\nTo limit which tasks are returned, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all tasks up to the default `limit`.\n',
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
            z.number().int().min(-1).max(500),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        sortBy: z.literal('name').exactOptional(),
        type: z.enum(['basic', 'system']).exactOptional(),
        scriptID: z.string().exactOptional(),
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
        'Creates a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task) and returns the task.\n\nUse this endpoint to create a scheduled task that runs a Flux script.\n\n#### InfluxDB Cloud\n\n- You can use either `flux` or `scriptID` to provide the task script.\n\n  - `flux`: a string of "raw" Flux that contains task options and the script--for example:\n\n    ```json\n    {\n      "flux": "option task = {name: \\"CPU Total 1 Hour New\\", every: 1h}\\\n      from(bucket: \\"telegraf\\")\n        |> range(start: -1h)\n        |> filter(fn: (r) => (r._measurement == \\"cpu\\"))\n        |> filter(fn: (r) =>\\n\\t\\t(r._field == \\"usage_system\\"))\n        |> filter(fn: (r) => (r.cpu == \\"cpu-total\\"))\n        |> aggregateWindow(every: 1h, fn: max)\n        |> to(bucket: \\"cpu_usage_user_total_1h\\", org: \\"INFLUX_ORG\\")",\n      "status": "active",\n      "description": "This task downsamples CPU data every hour"\n    }\n    ```\n\n  - `scriptID`: the ID of an [invokable script](#tag/Invokable-Scripts)\n    for the task to run.\n    To pass task options when using `scriptID`, pass the options as\n    properties in the request body--for example:\n\n    ```json\n    {\n      "name": "CPU Total 1 Hour New",\n      "description": "This task downsamples CPU data every hour",\n      "every": "1h",\n      "scriptID": "SCRIPT_ID",\n      "scriptParameters":\n        {\n          "rangeStart": "-1h",\n          "bucket": "telegraf",\n          "filterField": "cpu-total"\n        }\n      }\n    ```\n\n#### Limitations:\n\n- You can\'t use `flux` and `scriptID` for the same task.\n\n#### Related guides\n\n- [Get started with tasks](https://docs.influxdata.com/influxdb/cloud/process-data/get-started/)\n- [Create a task](https://docs.influxdata.com/influxdb/cloud/process-data/manage-tasks/create-task/)\n- [Common tasks](https://docs.influxdata.com/influxdb/cloud/process-data/common-tasks/)\n- [Task configuration options](https://docs.influxdata.com/influxdb/cloud/process-data/task-options/)\n',
      successStatus: 201,
      successDescription: 'Success. The response body contains a `tasks` list with the new task.',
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
        'Retrieves a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task).\n',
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
        'Deletes a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task) and associated records.\n\nUse this endpoint to delete a task and all associated records (task runs, logs, and labels).\nOnce the task is deleted, InfluxDB cancels all scheduled runs of the task.\n\nIf you want to disable a task instead of delete it, [update the task status to `inactive`](#operation/PatchTasksID).\n',
      successStatus: 204,
      successDescription:
        'Success. The task and task runs are deleted. Scheduled runs are canceled.',
    })
    .input(z.object({ taskID: z.string() })),
  patchTasksTaskID: oc
    .route({
      method: 'PATCH',
      path: '/tasks/{taskID}',
      tags: ['Tasks'],
      summary: 'Update a task',
      description:
        'Updates a [task](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#task),\nand then cancels all scheduled runs of the task.\n\nUse this endpoint to set, modify, or clear task properties--for example: `cron`, `name`, `flux`, `status`.\nOnce InfluxDB applies the update, it cancels all previously scheduled runs of the task.\n\nTo update a task, pass an object that contains the updated key-value pairs.\nTo activate or inactivate a task, set the `status` property.\n_`"status": "inactive"`_ cancels scheduled runs and prevents manual runs of the task.\n\n#### InfluxDB Cloud\n\n- Use either `flux` or `scriptID` to provide the task script.\n\n  - `flux`: a string of "raw" Flux that contains task options and the script--for example:\n\n    ```json\n    {\n      "flux": "option task = {name: \\"CPU Total 1 Hour New\\", every: 1h}\\\n      from(bucket: \\"telegraf\\")\n        |> range(start: -1h)\n        |> filter(fn: (r) => (r._measurement == \\"cpu\\"))\n        |> filter(fn: (r) =>\\n\\t\\t(r._field == \\"usage_system\\"))\n        |> filter(fn: (r) => (r.cpu == \\"cpu-total\\"))\n        |> aggregateWindow(every: 1h, fn: max)\n        |> to(bucket: \\"cpu_usage_user_total_1h\\", org: \\"INFLUX_ORG\\")",\n      "status": "active",\n      "description": "This task downsamples CPU data every hour"\n    }\n    ```\n\n  - `scriptID`: the ID of an [invokable script](#tag/Invokable-Scripts)\n    for the task to run.\n    To pass task options when using `scriptID`, pass the options as\n    properties in the request body--for example:\n\n    ```json\n    {\n      "name": "CPU Total 1 Hour New",\n      "description": "This task downsamples CPU data every hour",\n      "every": "1h",\n      "scriptID": "SCRIPT_ID",\n      "scriptParameters":\n        {\n          "rangeStart": "-1h",\n          "bucket": "telegraf",\n          "filterField": "cpu-total"\n        }\n      }\n    ```\n\n#### Limitations:\n\n- You can\'t use `flux` and `scriptID` for the same task.\n',
      successDescription: 'Success. The response body contains the updated task.',
    })
    .input(
      z.object({
        taskID: z.string(),
        status: TaskStatusTypeSchema.exactOptional(),
        flux: z
          .string()
          .meta({ description: 'Update the Flux script that the task runs.' })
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
        scriptID: z
          .string()
          .meta({ description: "Update the 'scriptID' of the task." })
          .exactOptional(),
        scriptParameters: z
          .object({})
          .meta({ description: "Update the 'scriptParameters' of the task." })
          .exactOptional(),
      }),
    )
    .output(TaskSchema),
}
