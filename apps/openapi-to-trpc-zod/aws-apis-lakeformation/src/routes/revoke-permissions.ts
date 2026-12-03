import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CatalogResourceSchema,
  DataCellsFilterResourceSchema,
  DataLakePrincipalStringSchema,
  DataLocationResourceSchema,
  DatabaseResourceSchema,
  LFTagKeyResourceSchema,
  LFTagPolicyResourceSchema,
  PermissionSchema,
  RevokePermissionsResponseSchema,
  TableResourceSchema,
  TableWithColumnsResourceSchema,
} from '../components'

const t = initTRPC.create()

export const RevokePermissionsRouter = t.router({
  postRevokePermissions: t.procedure
    .input(
      z.object({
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
          }),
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
          .meta({ description: 'A structure for the resource.' }),
        Permissions: z
          .array(PermissionSchema)
          .meta({
            description:
              'The permissions revoked to the principal on the resource. For information about permissions, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/security-data-access.html">Security and Access Control to Metadata and Data</a>.',
          }),
        PermissionsWithGrantOption: z
          .array(PermissionSchema)
          .meta({
            description:
              'Indicates a list of permissions for which to revoke the grant option allowing the principal to pass permissions to other principals.',
          })
          .exactOptional(),
      }),
    )
    .output(RevokePermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
