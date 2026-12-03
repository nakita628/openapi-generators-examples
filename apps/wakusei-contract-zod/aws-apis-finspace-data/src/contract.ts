import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        permissionGroupId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
        userId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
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
      z.object({
        permissionGroupId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
        userId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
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
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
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
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
        changeType: z
          .enum(['REPLACE', 'APPEND', 'MODIFY'])
          .meta({ description: 'Indicates how the given change will be applied to the dataset.' }),
        sourceParams: z
          .record(z.string(), StringMapValueSchema)
          .meta({ description: 'Source Parameters of a Changeset' }),
        formatParams: z
          .record(z.string(), StringMapValueSchema)
          .meta({ description: 'Format Parameters of a Changeset' }),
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
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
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
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
        autoUpdate: z.boolean().meta({ description: 'Common Boolean data type' }).exactOptional(),
        sortColumns: z
          .array(StringValueLength1to255Schema)
          .meta({ description: 'DataView Sort Column List' })
          .exactOptional(),
        partitionColumns: z
          .array(StringValueLength1to255Schema)
          .meta({ description: 'DataView Partition Column List' })
          .exactOptional(),
        asOfTimestamp: z
          .int()
          .meta({ description: 'Milliseconds since UTC epoch' })
          .exactOptional(),
        destinationTypeParams: z
          .object({
            destinationType: z
              .intersection(
                DataViewDestinationTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Destination type for a Dataview.</p> <ul> <li> <p> <code>GLUE_TABLE</code> – Glue table destination type.</p> </li> <li> <p> <code>S3</code> – S3 destination type.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            s3DestinationExportFileFormat: z
              .intersection(
                ExportFileFormatSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Dataview export file format.</p> <ul> <li> <p> <code>PARQUET</code> – Parquet export file format.</p> </li> <li> <p> <code>DELIMITED_TEXT</code> – Delimited text export file format.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            s3DestinationExportFileFormatOptions: z
              .intersection(
                S3DestinationFormatOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Format Options for S3 Destination type.</p> <p>Here is an example of how you could specify the <code>s3DestinationExportFileFormatOptions</code> </p> <p> <code> { "header": "true", "delimiter": ",", "compression": "gzip" }</code> </p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Structure for the Dataview destination type parameters.' }),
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
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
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
      z.object({
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
        datasetTitle: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255)
          .meta({ description: 'Title for a given Dataset' }),
        kind: z.enum(['TABULAR', 'NON_TABULAR']).meta({ description: 'Dataset Kind' }),
        datasetDescription: z
          .string()
          .regex(/[\s\S]*/)
          .max(1000)
          .meta({ description: 'Description of a dataset' })
          .exactOptional(),
        ownerInfo: z
          .object({
            name: z
              .intersection(
                OwnerNameSchema,
                z.any().meta({ description: 'The name of the Dataset owner.' }),
              )
              .exactOptional(),
            phoneNumber: z
              .intersection(
                PhoneNumberSchema,
                z.any().meta({ description: 'Phone number for the Dataset owner.' }),
              )
              .exactOptional(),
            email: z
              .intersection(
                EmailSchema,
                z.any().meta({ description: 'Email address for the Dataset owner.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'A structure for Dataset owner info.' })
          .exactOptional(),
        permissionGroupParams: z
          .object({
            permissionGroupId: z
              .intersection(
                PermissionGroupIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The unique identifier for the <code>PermissionGroup</code>.',
                  }),
              )
              .exactOptional(),
            datasetPermissions: z
              .intersection(
                ResourcePermissionsListSchema,
                z.any().meta({ description: 'List of resource permissions.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Permission group parameters for Dataset permissions.</p> <p>Here is an example of how you could specify the <code>PermissionGroupParams</code>:</p> <p> <code> { "permissionGroupId": "0r6fCRtSTUk4XPfXQe3M0g", "datasetPermissions": [ {"permission": "ViewDatasetDetails"}, {"permission": "AddDatasetData"}, {"permission": "EditDatasetMetadata"}, {"permission": "DeleteDataset"} ] } </code> </p>',
          }),
        alias: z
          .string()
          .regex(/^alias\/\S+/)
          .min(1)
          .max(255)
          .meta({ description: 'The unique resource identifier for a Dataset.' })
          .exactOptional(),
        schemaDefinition: z
          .object({
            tabularSchemaConfig: z
              .intersection(
                SchemaDefinitionSchema,
                z
                  .any()
                  .meta({ description: 'The configuration for a schema on a tabular Dataset.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'A union of schema types.' })
          .exactOptional(),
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
      z.object({
        name: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the permission group.' }),
        description: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(4000)
          .meta({ description: 'A brief description for the permission group.' })
          .exactOptional(),
        applicationPermissions: z
          .array(ApplicationPermissionSchema)
          .meta({
            description:
              "<p>The option to indicate FinSpace application permissions that are granted to a specific group.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
          }),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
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
      z.object({
        emailAddress: z
          .string()
          .regex(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}/)
          .min(4)
          .max(320)
          .meta({
            description:
              "The email address of the user that you want to register. The email address serves as a uniquer identifier for each user and cannot be changed after it's created.",
          }),
        type: z
          .enum(['SUPER_USER', 'APP_USER'])
          .meta({
            description:
              '<p>The option to indicate the type of user. Use one of the following options to specify this parameter:</p> <ul> <li> <p> <code>SUPER_USER</code> – A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
          }),
        firstName: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(50)
          .meta({ description: 'The first name of the user that you want to register.' })
          .exactOptional(),
        lastName: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(50)
          .meta({ description: 'The last name of the user that you want to register.' })
          .exactOptional(),
        ApiAccess: z
          .enum(['ENABLED', 'DISABLED'])
          .meta({
            description:
              '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
          })
          .exactOptional(),
        apiAccessPrincipalArn: z
          .string()
          .regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
          .min(20)
          .max(2048)
          .meta({
            description:
              'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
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
      z.object({
        datasetId: z
          .string()
          .regex(/[\s\S]*\S[\s\S]*/)
          .min(1)
          .max(255)
          .meta({ description: '1 - 255 character String' }),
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
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
        datasetTitle: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255)
          .meta({ description: 'Title for a given Dataset' }),
        kind: z.enum(['TABULAR', 'NON_TABULAR']).meta({ description: 'Dataset Kind' }),
        datasetDescription: z
          .string()
          .regex(/[\s\S]*/)
          .max(1000)
          .meta({ description: 'Description of a dataset' })
          .exactOptional(),
        alias: z
          .string()
          .regex(/^alias\/\S+/)
          .min(1)
          .max(255)
          .meta({ description: 'The unique resource identifier for a Dataset.' })
          .exactOptional(),
        schemaDefinition: z
          .object({
            tabularSchemaConfig: z
              .intersection(
                SchemaDefinitionSchema,
                z
                  .any()
                  .meta({ description: 'The configuration for a schema on a tabular Dataset.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'A union of schema types.' })
          .exactOptional(),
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
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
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
      z.object({
        permissionGroupId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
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
      z.object({
        permissionGroupId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
        name: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the permission group.' })
          .exactOptional(),
        description: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(4000)
          .meta({ description: 'A brief description for the permission group.' })
          .exactOptional(),
        applicationPermissions: z
          .array(ApplicationPermissionSchema)
          .meta({
            description:
              "<p>The permissions that are granted to a specific group for accessing the FinSpace application.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
          })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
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
      z.object({
        permissionGroupId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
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
      z.object({
        userId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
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
      z.object({
        userId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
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
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
        changesetId: z
          .string()
          .min(1)
          .max(26)
          .meta({ description: 'ID used to identify a Changeset' }),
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
      z.object({
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
        changesetId: z
          .string()
          .min(1)
          .max(26)
          .meta({ description: 'ID used to identify a Changeset' }),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
        sourceParams: z
          .record(z.string(), StringMapValueSchema)
          .meta({ description: 'Source Parameters of a Changeset' }),
        formatParams: z
          .record(z.string(), StringMapValueSchema)
          .meta({ description: 'Format Parameters of a Changeset' }),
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
      z.object({
        dataviewId: z.string().min(1).max(26).meta({ description: 'DataView ID' }),
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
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
      z.object({
        dataviewId: z.string().min(1).max(26).meta({ description: 'DataView ID' }),
        datasetId: z.string().min(1).max(26).meta({ description: 'ID for a given Dataset' }),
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
      z.object({
        durationInMinutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(60).max(720),
          )
          .exactOptional(),
        environmentId: z.string().min(1).max(26),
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
      z.object({
        userId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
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
      z.object({
        userId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
        type: z
          .enum(['SUPER_USER', 'APP_USER'])
          .meta({
            description:
              '<p>The option to indicate the type of user.</p> <ul> <li> <p> <code>SUPER_USER</code>– A user with permission to all the functionality and data in FinSpace.</p> </li> <li> <p> <code>APP_USER</code> – A user with specific permissions in FinSpace. The users are assigned permissions by adding them to a permission group.</p> </li> </ul>',
          })
          .exactOptional(),
        firstName: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(50)
          .meta({ description: 'The first name of the user.' })
          .exactOptional(),
        lastName: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(50)
          .meta({ description: 'The last name of the user.' })
          .exactOptional(),
        apiAccess: z
          .enum(['ENABLED', 'DISABLED'])
          .meta({
            description:
              '<p>The option to indicate whether the user can use the <code>GetProgrammaticAccessCredentials</code> API to obtain credentials that can then be used to access other FinSpace Data API operations.</p> <ul> <li> <p> <code>ENABLED</code> – The user has permissions to use the APIs.</p> </li> <li> <p> <code>DISABLED</code> – The user does not have permissions to use any APIs.</p> </li> </ul>',
          })
          .exactOptional(),
        apiAccessPrincipalArn: z
          .string()
          .regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
          .min(20)
          .max(2048)
          .meta({
            description:
              'The ARN identifier of an AWS user or role that is allowed to call the <code>GetProgrammaticAccessCredentials</code> API to obtain a credentials token for a specific FinSpace user. This must be an IAM role within your FinSpace account.',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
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
      z.object({
        locationType: z
          .enum(['INGESTION', 'SAGEMAKER'])
          .meta({
            description:
              '<p>Specify the type of the working location.</p> <ul> <li> <p> <code>SAGEMAKER</code> – Use the Amazon S3 location as a temporary location to store data content when working with FinSpace Notebooks that run on SageMaker studio.</p> </li> <li> <p> <code>INGESTION</code> – Use the Amazon S3 location as a staging location to copy your data content and then use the location with the Changeset creation operation.</p> </li> </ul>',
          })
          .exactOptional(),
      }),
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
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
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
      z.object({
        userId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
        nextToken: z.string().exactOptional(),
        maxResults: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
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
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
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
      z.object({
        permissionGroupId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
        nextToken: z.string().exactOptional(),
        maxResults: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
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
      z.object({
        userId: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(26),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(128)
          .meta({ description: 'Idempotence Token for API operations' })
          .exactOptional(),
      }),
    )
    .output(ResetUserPasswordResponseSchema),
}
