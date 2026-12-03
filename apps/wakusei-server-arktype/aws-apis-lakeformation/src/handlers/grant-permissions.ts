import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CatalogResourceSchema,
  DataCellsFilterResourceSchema,
  DataLakePrincipalStringSchema,
  DataLocationResourceSchema,
  DatabaseResourceSchema,
  GrantPermissionsResponseSchema,
  LFTagKeyResourceSchema,
  LFTagPolicyResourceSchema,
  PermissionSchema,
  TableResourceSchema,
  TableWithColumnsResourceSchema,
} from '../components'

export const postGrantPermissions = os
  .route({
    method: 'POST',
    path: '/GrantPermissions',
    description:
      '<p>Grants permissions to the principal to access metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3.</p> <p>For information about permissions, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/security-data-access.html">Security and Access Control to Metadata and Data</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        ),
      Principal: type({
        'DataLakePrincipalIdentifier?': type(DataLakePrincipalStringSchema).and(
          type('unknown').describe('An identifier for the Lake Formation principal.'),
        ),
      }).describe('The Lake Formation principal. Supported principals are IAM users or IAM roles.'),
      Resource: type({
        'Catalog?': type(CatalogResourceSchema).and(
          type('unknown').describe(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
        'Database?': type(DatabaseResourceSchema).and(
          type('unknown').describe(
            'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
          ),
        ),
        'Table?': type(TableResourceSchema).and(
          type('unknown').describe(
            'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
          ),
        ),
        'TableWithColumns?': type(TableWithColumnsResourceSchema).and(
          type('unknown').describe(
            'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
          ),
        ),
        'DataLocation?': type(DataLocationResourceSchema).and(
          type('unknown').describe(
            'The location of an Amazon S3 path where permissions are granted or revoked. ',
          ),
        ),
        'DataCellsFilter?': type(DataCellsFilterResourceSchema).and(
          type('unknown').describe('A data cell filter.'),
        ),
        'LFTag?': type(LFTagKeyResourceSchema).and(
          type('unknown').describe('The LF-tag key and values attached to a resource.'),
        ),
        'LFTagPolicy?': type(LFTagPolicyResourceSchema).and(
          type('unknown').describe(
            "A list of LF-tag conditions that define a resource's LF-tag policy.",
          ),
        ),
      }).describe('A structure for the resource.'),
      Permissions: type(PermissionSchema)
        .array()
        .describe(
          'The permissions granted to the principal on the resource. Lake Formation defines privileges to grant and revoke access to metadata in the Data Catalog and data organized in underlying data storage such as Amazon S3. Lake Formation requires that each principal be authorized to perform a specific task on Lake Formation resources. ',
        ),
      'PermissionsWithGrantOption?': type(PermissionSchema)
        .array()
        .describe(
          'Indicates a list of the granted permissions that the principal may pass to other users. These permissions may only be a subset of the permissions granted in the <code>Privileges</code>.',
        ),
    }),
  )
  .output(GrantPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
