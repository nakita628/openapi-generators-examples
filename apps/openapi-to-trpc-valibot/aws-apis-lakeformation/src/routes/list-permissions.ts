import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CatalogId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
          Principal: v.pipe(
            v.partial(
              v.object({
                DataLakePrincipalIdentifier: v.intersect([
                  DataLakePrincipalStringSchema,
                  v.pipe(v.any(), v.description('An identifier for the Lake Formation principal.')),
                ]),
              }),
            ),
            v.description(
              'The Lake Formation principal. Supported principals are IAM users or IAM roles.',
            ),
          ),
          ResourceType: v.pipe(
            v.picklist([
              'CATALOG',
              'DATABASE',
              'TABLE',
              'DATA_LOCATION',
              'LF_TAG',
              'LF_TAG_POLICY',
              'LF_TAG_POLICY_DATABASE',
              'LF_TAG_POLICY_TABLE',
            ]),
            v.description('Specifies a resource type to filter the permissions returned.'),
          ),
          Resource: v.pipe(
            v.partial(
              v.object({
                Catalog: v.intersect([
                  CatalogResourceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
                    ),
                  ),
                ]),
                Database: v.intersect([
                  DatabaseResourceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The database for the resource. Unique to the Data Catalog. A database is a set of associated table definitions organized into a logical group. You can Grant and Revoke database permissions to a principal. ',
                    ),
                  ),
                ]),
                Table: v.intersect([
                  TableResourceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The table for the resource. A table is a metadata definition that represents your data. You can Grant and Revoke table privileges to a principal. ',
                    ),
                  ),
                ]),
                TableWithColumns: v.intersect([
                  TableWithColumnsResourceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The table with columns for the resource. A principal with permissions to this resource can select metadata from the columns of a table in the Data Catalog and the underlying data in Amazon S3.',
                    ),
                  ),
                ]),
                DataLocation: v.intersect([
                  DataLocationResourceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The location of an Amazon S3 path where permissions are granted or revoked. ',
                    ),
                  ),
                ]),
                DataCellsFilter: v.intersect([
                  DataCellsFilterResourceSchema,
                  v.pipe(v.any(), v.description('A data cell filter.')),
                ]),
                LFTag: v.intersect([
                  LFTagKeyResourceSchema,
                  v.pipe(
                    v.any(),
                    v.description('The LF-tag key and values attached to a resource.'),
                  ),
                ]),
                LFTagPolicy: v.intersect([
                  LFTagPolicyResourceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "A list of LF-tag conditions that define a resource's LF-tag policy.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description('A structure for the resource.'),
          ),
          IncludeRelated: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5)),
            v.description('Indicates that related permissions should be included in the results.'),
          ),
        }),
      ),
    )
    .output(ListPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
