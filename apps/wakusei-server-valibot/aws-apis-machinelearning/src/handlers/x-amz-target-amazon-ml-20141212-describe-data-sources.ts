import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ComparatorValueSchema,
  DataSourceFilterVariableSchema,
  DescribeDataSourcesOutputSchema,
  SortOrderSchema,
} from '../components'

export const postXAmzTargetAmazonML20141212DescribeDataSources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonML_20141212.DescribeDataSources',
    description:
      'Returns a list of <code>DataSource</code> that match the search criteria in the request.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      FilterVariable: v.optional(
        v.intersect([
          DataSourceFilterVariableSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Use one of the following variables to filter a list of <code>DataSource</code>:</p> <ul> <li> <p> <code>CreatedAt</code> - Sets the search criteria to <code>DataSource</code> creation dates.</p> </li> <li> <p> <code>Status</code> - Sets the search criteria to <code>DataSource</code> statuses.</p> </li> <li> <p> <code>Name</code> - Sets the search criteria to the contents of <code>DataSource</code> <code>Name</code>.</p> </li> <li> <p> <code>DataUri</code> - Sets the search criteria to the URI of data files used to create the <code>DataSource</code>. The URI can identify either a file or an Amazon Simple Storage Service (Amazon S3) bucket or directory.</p> </li> <li> <p> <code>IAMUser</code> - Sets the search criteria to the user account that invoked the <code>DataSource</code> creation.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      EQ: v.optional(
        v.intersect([
          ComparatorValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that exactly match the value specified with <code>EQ</code>.',
            ),
          ),
        ]),
      ),
      GT: v.optional(
        v.intersect([
          ComparatorValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The greater than operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are greater than the value specified with <code>GT</code>.',
            ),
          ),
        ]),
      ),
      LT: v.optional(
        v.intersect([
          ComparatorValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The less than operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are less than the value specified with <code>LT</code>.',
            ),
          ),
        ]),
      ),
      GE: v.optional(
        v.intersect([
          ComparatorValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The greater than or equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are greater than or equal to the value specified with <code>GE</code>. ',
            ),
          ),
        ]),
      ),
      LE: v.optional(
        v.intersect([
          ComparatorValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The less than or equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values that are less than or equal to the value specified with <code>LE</code>.',
            ),
          ),
        ]),
      ),
      NE: v.optional(
        v.intersect([
          ComparatorValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The not equal to operator. The <code>DataSource</code> results will have <code>FilterVariable</code> values not equal to the value specified with <code>NE</code>.',
            ),
          ),
        ]),
      ),
      Prefix: v.optional(
        v.intersect([
          ComparatorValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A string that is found at the beginning of a variable, such as <code>Name</code> or <code>Id</code>.</p> <p>For example, a <code>DataSource</code> could have the <code>Name</code> <code>2014-09-09-HolidayGiftMailer</code>. To search for this <code>DataSource</code>, select <code>Name</code> for the <code>FilterVariable</code> and any of the following strings for the <code>Prefix</code>: </p> <ul> <li> <p>2014-09</p> </li> <li> <p>2014-09-09</p> </li> <li> <p>2014-09-09-Holiday</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A two-value parameter that determines the sequence of the resulting list of <code>DataSource</code>.</p> <ul> <li> <p> <code>asc</code> - Arranges the list in ascending order (A-Z, 0-9).</p> </li> <li> <p> <code>dsc</code> - Arranges the list in descending order (Z-A, 9-0).</p> </li> </ul> <p>Results are sorted by <code>FilterVariable</code>.</p>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeDataSourcesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
