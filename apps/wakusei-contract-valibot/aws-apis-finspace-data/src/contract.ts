import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ApplicationPermissionSchema,
  AssociateUserToPermissionGroupResponseSchema,
  CreateChangesetResponseSchema,
  CreateDataViewResponseSchema,
  CreateDatasetResponseSchema,
  CreatePermissionGroupResponseSchema,
  CreateUserResponseSchema,
  DataViewDestinationTypeSchema,
  DeleteDatasetResponseSchema,
  DeletePermissionGroupResponseSchema,
  DisableUserResponseSchema,
  DisassociateUserFromPermissionGroupResponseSchema,
  EmailSchema,
  EnableUserResponseSchema,
  ExportFileFormatSchema,
  GetChangesetResponseSchema,
  GetDataViewResponseSchema,
  GetDatasetResponseSchema,
  GetExternalDataViewAccessDetailsResponseSchema,
  GetPermissionGroupResponseSchema,
  GetProgrammaticAccessCredentialsResponseSchema,
  GetUserResponseSchema,
  GetWorkingLocationResponseSchema,
  ListChangesetsResponseSchema,
  ListDataViewsResponseSchema,
  ListDatasetsResponseSchema,
  ListPermissionGroupsByUserResponseSchema,
  ListPermissionGroupsResponseSchema,
  ListUsersByPermissionGroupResponseSchema,
  ListUsersResponseSchema,
  OwnerNameSchema,
  PermissionGroupIdSchema,
  PhoneNumberSchema,
  ResetUserPasswordResponseSchema,
  ResourcePermissionsListSchema,
  S3DestinationFormatOptionsSchema,
  SchemaDefinitionSchema,
  StringMapValueSchema,
  StringValueLength1to255Schema,
  UpdateChangesetResponseSchema,
  UpdateDatasetResponseSchema,
  UpdatePermissionGroupResponseSchema,
  UpdateUserResponseSchema,
} from './components'

export const contract = {
  postPermissionGroupPermissionGroupIdUsersUserId: oc
    .route({
      method: 'POST',
      path: '/permission-group/{permissionGroupId}/users/{userId}',
      description:
        'Adds a user account to a permission group to grant permissions for actions a user can perform in FinSpace.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        permissionGroupId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(26),
        ),
        userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
      }),
    )
    .output(AssociateUserToPermissionGroupResponseSchema),
  deletePermissionGroupPermissionGroupIdUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/permission-group/{permissionGroupId}/users/{userId}',
      description: 'Removes a user account from a permission group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        permissionGroupId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(26),
        ),
        userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
      }),
    )
    .output(DisassociateUserFromPermissionGroupResponseSchema),
  getDatasetsDatasetIdChangesetsv2: oc
    .route({
      method: 'GET',
      path: '/datasets/{datasetId}/changesetsv2',
      description: 'Lists the FinSpace Changesets for a Dataset.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListChangesetsResponseSchema),
  postDatasetsDatasetIdChangesetsv2: oc
    .route({
      method: 'POST',
      path: '/datasets/{datasetId}/changesetsv2',
      description: 'Creates a new Changeset in a FinSpace Dataset.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
        changeType: v.pipe(
          v.picklist(['REPLACE', 'APPEND', 'MODIFY']),
          v.description('Indicates how the given change will be applied to the dataset.'),
        ),
        sourceParams: v.pipe(
          v.record(v.string(), StringMapValueSchema),
          v.description('Source Parameters of a Changeset'),
        ),
        formatParams: v.pipe(
          v.record(v.string(), StringMapValueSchema),
          v.description('Format Parameters of a Changeset'),
        ),
      }),
    )
    .output(CreateChangesetResponseSchema),
  getDatasetsDatasetIdDataviewsv2: oc
    .route({
      method: 'GET',
      path: '/datasets/{datasetId}/dataviewsv2',
      description: 'Lists all available Dataviews for a Dataset.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
      }),
    )
    .output(ListDataViewsResponseSchema),
  postDatasetsDatasetIdDataviewsv2: oc
    .route({
      method: 'POST',
      path: '/datasets/{datasetId}/dataviewsv2',
      description: 'Creates a Dataview for a Dataset.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
        autoUpdate: v.optional(v.pipe(v.boolean(), v.description('Common Boolean data type'))),
        sortColumns: v.optional(
          v.pipe(
            v.array(StringValueLength1to255Schema),
            v.description('DataView Sort Column List'),
          ),
        ),
        partitionColumns: v.optional(
          v.pipe(
            v.array(StringValueLength1to255Schema),
            v.description('DataView Partition Column List'),
          ),
        ),
        asOfTimestamp: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Milliseconds since UTC epoch')),
        ),
        destinationTypeParams: v.pipe(
          v.partial(
            v.object({
              destinationType: v.intersect([
                DataViewDestinationTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Destination type for a Dataview.</p> <ul> <li> <p> <code>GLUE_TABLE</code> – Glue table destination type.</p> </li> <li> <p> <code>S3</code> – S3 destination type.</p> </li> </ul>',
                  ),
                ),
              ]),
              s3DestinationExportFileFormat: v.intersect([
                ExportFileFormatSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Dataview export file format.</p> <ul> <li> <p> <code>PARQUET</code> – Parquet export file format.</p> </li> <li> <p> <code>DELIMITED_TEXT</code> – Delimited text export file format.</p> </li> </ul>',
                  ),
                ),
              ]),
              s3DestinationExportFileFormatOptions: v.intersect([
                S3DestinationFormatOptionsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Format Options for S3 Destination type.</p> <p>Here is an example of how you could specify the <code>s3DestinationExportFileFormatOptions</code> </p> <p> <code> { "header": "true", "delimiter": ",", "compression": "gzip" }</code> </p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Structure for the Dataview destination type parameters.'),
        ),
      }),
    )
    .output(CreateDataViewResponseSchema),
  getDatasetsv2: oc
    .route({
      method: 'GET',
      path: '/datasetsv2',
      description: 'Lists all of the active Datasets that a user has access to.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
      }),
    )
    .output(ListDatasetsResponseSchema),
  postDatasetsv2: oc
    .route({
      method: 'POST',
      path: '/datasetsv2',
      description: 'Creates a new FinSpace Dataset.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
        datasetTitle: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Title for a given Dataset'),
        ),
        kind: v.pipe(v.picklist(['TABULAR', 'NON_TABULAR']), v.description('Dataset Kind')),
        datasetDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(1000)),
            v.description('Description of a dataset'),
          ),
        ),
        ownerInfo: v.optional(
          v.pipe(
            v.partial(
              v.object({
                name: v.intersect([
                  OwnerNameSchema,
                  v.pipe(v.any(), v.description('The name of the Dataset owner.')),
                ]),
                phoneNumber: v.intersect([
                  PhoneNumberSchema,
                  v.pipe(v.any(), v.description('Phone number for the Dataset owner.')),
                ]),
                email: v.intersect([
                  EmailSchema,
                  v.pipe(v.any(), v.description('Email address for the Dataset owner.')),
                ]),
              }),
            ),
            v.description('A structure for Dataset owner info.'),
          ),
        ),
        permissionGroupParams: v.pipe(
          v.partial(
            v.object({
              permissionGroupId: v.intersect([
                PermissionGroupIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The unique identifier for the <code>PermissionGroup</code>.'),
                ),
              ]),
              datasetPermissions: v.intersect([
                ResourcePermissionsListSchema,
                v.pipe(v.any(), v.description('List of resource permissions.')),
              ]),
            }),
          ),
          v.description(
            '<p>Permission group parameters for Dataset permissions.</p> <p>Here is an example of how you could specify the <code>PermissionGroupParams</code>:</p> <p> <code> { "permissionGroupId": "0r6fCRtSTUk4XPfXQe3M0g", "datasetPermissions": [ {"permission": "ViewDatasetDetails"}, {"permission": "AddDatasetData"}, {"permission": "EditDatasetMetadata"}, {"permission": "DeleteDataset"} ] } </code> </p>',
          ),
        ),
        alias: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^alias\/\S+/), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The unique resource identifier for a Dataset.'),
          ),
        ),
        schemaDefinition: v.optional(
          v.pipe(
            v.partial(
              v.object({
                tabularSchemaConfig: v.intersect([
                  SchemaDefinitionSchema,
                  v.pipe(
                    v.any(),
                    v.description('The configuration for a schema on a tabular Dataset.'),
                  ),
                ]),
              }),
            ),
            v.description('A union of schema types.'),
          ),
        ),
      }),
    )
    .output(CreateDatasetResponseSchema),
  postPermissionGroup: oc
    .route({
      method: 'POST',
      path: '/permission-group',
      description:
        'Creates a group of permissions for various actions that a user can perform in FinSpace.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name of the permission group.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(4000)),
            v.description('A brief description for the permission group.'),
          ),
        ),
        applicationPermissions: v.pipe(
          v.array(ApplicationPermissionSchema),
          v.description(
            "<p>The option to indicate FinSpace application permissions that are granted to a specific group.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
      }),
    )
    .output(CreatePermissionGroupResponseSchema),
  postUser: oc
    .route({
      method: 'POST',
      path: '/user',
      description: 'Creates a new user in FinSpace.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        emailAddress: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}/),
            v.minCodePoints(4),
            v.maxCodePoints(320),
          ),
          v.description(
            "The email address of the user that you want to register. The email address serves as a uniquer identifier for each user and cannot be changed after it's created.",
          ),
        ),
        type: v.pipe(
          v.picklist(['SUPER_USER', 'APP_USER']),
          v.description(
            '<p>The option to indicate the type of user. Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('The first name of the user that you want to register.'),
          ),
        ),
        lastName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('The last name of the user that you want to register.'),
          ),
        ),
        ApiAccess: v.optional(
          v.pipe(
            v.picklist(['ENABLED', 'DISABLED']),
            v.description(
              '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
            ),
          ),
        ),
        apiAccessPrincipalArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/),
              v.minCodePoints(20),
              v.maxCodePoints(2048),
            ),
            v.description(
              'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
            ),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
      }),
    )
    .output(CreateUserResponseSchema),
  getDatasetsv2DatasetId: oc
    .route({
      method: 'GET',
      path: '/datasetsv2/{datasetId}',
      description: 'Returns information about a Dataset.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*\S[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('1 - 255 character String'),
        ),
      }),
    )
    .output(GetDatasetResponseSchema),
  putDatasetsv2DatasetId: oc
    .route({
      method: 'PUT',
      path: '/datasetsv2/{datasetId}',
      description: 'Updates a FinSpace Dataset.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
        datasetTitle: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Title for a given Dataset'),
        ),
        kind: v.pipe(v.picklist(['TABULAR', 'NON_TABULAR']), v.description('Dataset Kind')),
        datasetDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(1000)),
            v.description('Description of a dataset'),
          ),
        ),
        alias: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^alias\/\S+/), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The unique resource identifier for a Dataset.'),
          ),
        ),
        schemaDefinition: v.optional(
          v.pipe(
            v.partial(
              v.object({
                tabularSchemaConfig: v.intersect([
                  SchemaDefinitionSchema,
                  v.pipe(
                    v.any(),
                    v.description('The configuration for a schema on a tabular Dataset.'),
                  ),
                ]),
              }),
            ),
            v.description('A union of schema types.'),
          ),
        ),
      }),
    )
    .output(UpdateDatasetResponseSchema),
  deleteDatasetsv2DatasetId: oc
    .route({
      method: 'DELETE',
      path: '/datasetsv2/{datasetId}',
      description: 'Deletes a FinSpace Dataset.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
      }),
    )
    .output(DeleteDatasetResponseSchema),
  getPermissionGroupPermissionGroupId: oc
    .route({
      method: 'GET',
      path: '/permission-group/{permissionGroupId}',
      description: 'Retrieves the details of a specific permission group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        permissionGroupId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(26),
        ),
      }),
    )
    .output(GetPermissionGroupResponseSchema),
  putPermissionGroupPermissionGroupId: oc
    .route({
      method: 'PUT',
      path: '/permission-group/{permissionGroupId}',
      description:
        'Modifies the details of a permission group. You cannot modify a <code>permissionGroupID</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        permissionGroupId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(26),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The name of the permission group.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(4000)),
            v.description('A brief description for the permission group.'),
          ),
        ),
        applicationPermissions: v.optional(
          v.pipe(
            v.array(ApplicationPermissionSchema),
            v.description(
              "<p>The permissions that are granted to a specific group for accessing the FinSpace application.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
            ),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
      }),
    )
    .output(UpdatePermissionGroupResponseSchema),
  deletePermissionGroupPermissionGroupId: oc
    .route({
      method: 'DELETE',
      path: '/permission-group/{permissionGroupId}',
      description: 'Deletes a permission group. This action is irreversible.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        permissionGroupId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(26),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
      }),
    )
    .output(DeletePermissionGroupResponseSchema),
  postUserUserIdDisable: oc
    .route({
      method: 'POST',
      path: '/user/{userId}/disable',
      description: 'Denies access to the FinSpace web application and API for the specified user.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
      }),
    )
    .output(DisableUserResponseSchema),
  postUserUserIdEnable: oc
    .route({
      method: 'POST',
      path: '/user/{userId}/enable',
      description: ' Allows the specified user to access the FinSpace web application and API.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
      }),
    )
    .output(EnableUserResponseSchema),
  getDatasetsDatasetIdChangesetsv2ChangesetId: oc
    .route({
      method: 'GET',
      path: '/datasets/{datasetId}/changesetsv2/{changesetId}',
      description: 'Get information about a Changeset.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
        changesetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID used to identify a Changeset'),
        ),
      }),
    )
    .output(GetChangesetResponseSchema),
  putDatasetsDatasetIdChangesetsv2ChangesetId: oc
    .route({
      method: 'PUT',
      path: '/datasets/{datasetId}/changesetsv2/{changesetId}',
      description: 'Updates a FinSpace Changeset.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
        changesetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID used to identify a Changeset'),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
        sourceParams: v.pipe(
          v.record(v.string(), StringMapValueSchema),
          v.description('Source Parameters of a Changeset'),
        ),
        formatParams: v.pipe(
          v.record(v.string(), StringMapValueSchema),
          v.description('Format Parameters of a Changeset'),
        ),
      }),
    )
    .output(UpdateChangesetResponseSchema),
  getDatasetsDatasetIdDataviewsv2DataviewId: oc
    .route({
      method: 'GET',
      path: '/datasets/{datasetId}/dataviewsv2/{dataviewId}',
      description: 'Gets information about a Dataview.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        dataviewId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('DataView ID'),
        ),
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
      }),
    )
    .output(GetDataViewResponseSchema),
  postDatasetsDatasetIdDataviewsv2DataviewIdExternalAccessDetails: oc
    .route({
      method: 'POST',
      path: '/datasets/{datasetId}/dataviewsv2/{dataviewId}/external-access-details',
      description:
        '<p>Returns the credentials to access the external Dataview from an S3 location. To call this API:</p> <ul> <li> <p>You must retrieve the programmatic credentials.</p> </li> <li> <p>You must be a member of a FinSpace user group, where the dataset that you want to access has <code>Read Dataset Data</code> permissions.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        dataviewId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('DataView ID'),
        ),
        datasetId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
          v.description('ID for a given Dataset'),
        ),
      }),
    )
    .output(GetExternalDataViewAccessDetailsResponseSchema),
  getCredentialsProgrammaticEnvironmentId: oc
    .route({
      method: 'GET',
      path: '/credentials/programmatic#environmentId',
      description: 'Request programmatic credentials to use with FinSpace SDK.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        durationInMinutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 60, maximum: 720 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(60),
            v.maxValue(720),
          ),
        ),
        environmentId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(26)),
      }),
    )
    .output(GetProgrammaticAccessCredentialsResponseSchema),
  getUserUserId: oc
    .route({
      method: 'GET',
      path: '/user/{userId}',
      description: 'Retrieves details for a specific user.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
      }),
    )
    .output(GetUserResponseSchema),
  putUserUserId: oc
    .route({
      method: 'PUT',
      path: '/user/{userId}',
      description:
        'Modifies the details of the specified user account. You cannot update the <code>userId</code> for a user.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
        type: v.optional(
          v.pipe(
            v.picklist(['SUPER_USER', 'APP_USER']),
            v.description(
              '<p>The option to indicate the type of user.</p> <ul> <li> <p> <code>SUPER_USER</code>– A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
            ),
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('The first name of the user.'),
          ),
        ),
        lastName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('The last name of the user.'),
          ),
        ),
        apiAccess: v.optional(
          v.pipe(
            v.picklist(['ENABLED', 'DISABLED']),
            v.description(
              '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
            ),
          ),
        ),
        apiAccessPrincipalArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/),
              v.minCodePoints(20),
              v.maxCodePoints(2048),
            ),
            v.description(
              'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
            ),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
      }),
    )
    .output(UpdateUserResponseSchema),
  postWorkingLocationV1: oc
    .route({
      method: 'POST',
      path: '/workingLocationV1',
      description:
        'A temporary Amazon S3 location, where you can copy your files from a source location to stage or use as a scratch space in FinSpace notebook.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          locationType: v.pipe(
            v.picklist(['INGESTION', 'SAGEMAKER']),
            v.description(
              '<p>Specify the type of the working location.</p> <ul> <li> <p> <code>SAGEMAKER</code> – Use the Amazon S3 location as a temporary location to store data content when working with FinSpace Notebooks that run on SageMaker studio.</p> </li> <li> <p> <code>INGESTION</code> – Use the Amazon S3 location as a staging location to copy your data content and then use the location with the Changeset creation operation.</p> </li> </ul>',
            ),
          ),
        }),
      ),
    )
    .output(GetWorkingLocationResponseSchema),
  getPermissionGroupMaxResults: oc
    .route({
      method: 'GET',
      path: '/permission-group#maxResults',
      description: 'Lists all available permission groups in FinSpace.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      }),
    )
    .output(ListPermissionGroupsResponseSchema),
  getUserUserIdPermissionGroupsMaxResults: oc
    .route({
      method: 'GET',
      path: '/user/{userId}/permission-groups#maxResults',
      description:
        'Lists all the permission groups that are associated with a specific user account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
        nextToken: v.optional(v.string()),
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      }),
    )
    .output(ListPermissionGroupsByUserResponseSchema),
  getUserMaxResults: oc
    .route({
      method: 'GET',
      path: '/user#maxResults',
      description: 'Lists all available user accounts in FinSpace.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      }),
    )
    .output(ListUsersResponseSchema),
  getPermissionGroupPermissionGroupIdUsersMaxResults: oc
    .route({
      method: 'GET',
      path: '/permission-group/{permissionGroupId}/users#maxResults',
      description: 'Lists details of all the users in a specific permission group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        permissionGroupId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(26),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      }),
    )
    .output(ListUsersByPermissionGroupResponseSchema),
  postUserUserIdPassword: oc
    .route({
      method: 'POST',
      path: '/user/{userId}/password',
      description:
        'Resets the password for a specified user ID and generates a temporary one. Only a superuser can reset password for other users. Resetting the password immediately invalidates the previous password associated with the user.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
      }),
    )
    .output(ResetUserPasswordResponseSchema),
}
