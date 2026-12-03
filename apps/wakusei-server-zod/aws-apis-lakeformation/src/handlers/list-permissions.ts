import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CatalogResourceSchema,
  DataCellsFilterResourceSchema,
  DataLakePrincipalStringSchema,
  DataLocationResourceSchema,
  DatabaseResourceSchema,
  LFTagKeyResourceSchema,
  LFTagPolicyResourceSchema,
  ListPermissionsResponseSchema,
  TableResourceSchema,
  TableWithColumnsResourceSchema,
} from '../components'

export const postListPermissions = os
  .route({
    method: 'POST',
    path: '/ListPermissions',
    description:
      '<p>Returns a list of the principal permissions on the resource, filtered by the permissions of the caller. For example, if you are granted an ALTER permission, you are able to see only the principal permissions for ALTER.</p> <p>This operation returns only those permissions that have been explicitly granted.</p> <p>For information about permissions, see <a href="https://docs-aws.amazon.com/lake-formation/latest/dg/security-data-access.html">Security and Access Control to Metadata and Data</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CatalogId: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        })
        .exactOptional(),
      Principal: z
        .object({
          DataLakePrincipalIdentifier: z
            .intersection(
              DataLakePrincipalStringSchema,
              z.any().meta({ description: 'An identifier for the Lake Formation principal.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The Lake Formation principal. Supported principals are IAM users or IAM roles.',
        })
        .exactOptional(),
      ResourceType: z
        .enum([
          'CATALOG',
          'DATABASE',
          'TABLE',
          'DATA_LOCATION',
          'LF_TAG',
          'LF_TAG_POLICY',
          'LF_TAG_POLICY_DATABASE',
          'LF_TAG_POLICY_TABLE',
        ])
        .meta({ description: 'Specifies a resource type to filter the permissions returned.' })
        .exactOptional(),
      Resource: z
        .object({
          Catalog: z
            .intersection(
              CatalogResourceSchema,
              z
                .any()
                .meta({
                  description:
                    'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
                }),
            )
            .exactOptional(),
          Database: z
            .intersection(
              DatabaseResourceSchema,
              z
                .any()
                .meta({
                  description:
                    'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
                }),
            )
            .exactOptional(),
          Table: z
            .intersection(
              TableResourceSchema,
              z
                .any()
                .meta({
                  description:
                    'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
                }),
            )
            .exactOptional(),
          TableWithColumns: z
            .intersection(
              TableWithColumnsResourceSchema,
              z
                .any()
                .meta({
                  description:
                    'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
                }),
            )
            .exactOptional(),
          DataLocation: z
            .intersection(
              DataLocationResourceSchema,
              z
                .any()
                .meta({
                  description:
                    'The location of an Amazon S3 path where permissions are granted or revoked. ',
                }),
            )
            .exactOptional(),
          DataCellsFilter: z
            .intersection(
              DataCellsFilterResourceSchema,
              z.any().meta({ description: 'A data cell filter.' }),
            )
            .exactOptional(),
          LFTag: z
            .intersection(
              LFTagKeyResourceSchema,
              z.any().meta({ description: 'The LF-tag key and values attached to a resource.' }),
            )
            .exactOptional(),
          LFTagPolicy: z
            .intersection(
              LFTagPolicyResourceSchema,
              z
                .any()
                .meta({
                  description:
                    "A list of LF-tag conditions that define a resource's LF-tag policy.",
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'A structure for the resource.' })
        .exactOptional(),
      IncludeRelated: z
        .string()
        .min(1)
        .max(5)
        .meta({
          description: 'Indicates that related permissions should be included in the results.',
        })
        .exactOptional(),
    }),
  )
  .output(ListPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
