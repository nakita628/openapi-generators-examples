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
  ListPermissionsResponseSchema,
  TableResourceSchema,
  TableWithColumnsResourceSchema,
} from '../components'

const t = initTRPC.create()

export const ListPermissionsRouter = t.router({
  postListPermissions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
