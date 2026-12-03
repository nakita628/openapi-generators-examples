import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AuditContextSchema,
  CatalogIdStringSchema,
  GetUnfilteredPartitionsMetadataResponseSchema,
  NameStringSchema,
  PermissionTypeListSchema,
  PredicateStringSchema,
  SegmentSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetUnfilteredPartitionsMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata',
    description:
      '<p>Retrieves partition metadata from the Data Catalog that contains unfiltered metadata.</p> <p>For IAM authorization, the public IAM action associated with this API is <code>glue:GetPartitions</code>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CatalogId: v.intersect([
        CatalogIdStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the Data Catalog where the partitions in question reside. If none is provided, the AWS account ID is used by default. ',
          ),
        ),
      ]),
      DatabaseName: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the catalog database where the partitions reside.'),
        ),
      ]),
      TableName: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The name of the table that contains the partition.')),
      ]),
      Expression: v.optional(
        v.intersect([
          PredicateStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>An expression that filters the partitions to be returned.</p> <p>The expression uses SQL syntax similar to the SQL <code>WHERE</code> filter clause. The SQL statement parser <a href=\"http://jsqlparser.sourceforge.net/home.php\">JSQLParser</a> parses the expression. </p> <p> <i>Operators</i>: The following are the operators that you can use in the <code>Expression</code> API call:</p> <dl> <dt>=</dt> <dd> <p>Checks whether the values of the two operands are equal; if yes, then the condition becomes true.</p> <p>Example: Assume 'variable a' holds 10 and 'variable b' holds 20. </p> <p>(a = b) is not true.</p> </dd> <dt>&lt; &gt;</dt> <dd> <p>Checks whether the values of two operands are equal; if the values are not equal, then the condition becomes true.</p> <p>Example: (a &lt; &gt; b) is true.</p> </dd> <dt>&gt;</dt> <dd> <p>Checks whether the value of the left operand is greater than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt; b) is not true.</p> </dd> <dt>&lt;</dt> <dd> <p>Checks whether the value of the left operand is less than the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt; b) is true.</p> </dd> <dt>&gt;=</dt> <dd> <p>Checks whether the value of the left operand is greater than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &gt;= b) is not true.</p> </dd> <dt>&lt;=</dt> <dd> <p>Checks whether the value of the left operand is less than or equal to the value of the right operand; if yes, then the condition becomes true.</p> <p>Example: (a &lt;= b) is true.</p> </dd> <dt>AND, OR, IN, BETWEEN, LIKE, NOT, IS NULL</dt> <dd> <p>Logical operators.</p> </dd> </dl> <p> <i>Supported Partition Key Types</i>: The following are the supported partition keys.</p> <ul> <li> <p> <code>string</code> </p> </li> <li> <p> <code>date</code> </p> </li> <li> <p> <code>timestamp</code> </p> </li> <li> <p> <code>int</code> </p> </li> <li> <p> <code>bigint</code> </p> </li> <li> <p> <code>long</code> </p> </li> <li> <p> <code>tinyint</code> </p> </li> <li> <p> <code>smallint</code> </p> </li> <li> <p> <code>decimal</code> </p> </li> </ul> <p>If an type is encountered that is not valid, an exception is thrown. </p>",
            ),
          ),
        ]),
      ),
      AuditContext: v.optional(
        v.intersect([
          AuditContextSchema,
          v.pipe(
            v.any(),
            v.description('A structure containing Lake Formation audit context information.'),
          ),
        ]),
      ),
      SupportedPermissionTypes: v.intersect([
        PermissionTypeListSchema,
        v.pipe(v.any(), v.description('A list of supported permission types. ')),
      ]),
      Segment: v.optional(
        v.intersect([
          SegmentSchema,
          v.pipe(
            v.any(),
            v.description("The segment of the table's partitions to scan in this request."),
          ),
        ]),
      ),
    }),
  )
  .output(GetUnfilteredPartitionsMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
